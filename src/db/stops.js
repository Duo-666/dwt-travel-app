import { db } from './db.js';
import { getPhotosByStop, preparePhotoRecords } from './photos.js';

// Data access layer for places (stops) on a journey.

// Converts a value to a number, or null if it is empty or not a valid number.
function toNumberOrNull(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

// Keeps only the fields a place is allowed to have and tidies them up.
// Photos are not here: they are saved in their own table.
function cleanStop(data) {
  return {
    title: data.title?.trim() ?? '',
    note: data.note?.trim() ?? '',
    date: data.date || '',
    lat: toNumberOrNull(data.lat),           // latitude from the GPS, or null
    lng: toNumberOrNull(data.lng),           // longitude from the GPS, or null
    accuracy: toNumberOrNull(data.accuracy), // GPS accuracy in metres, or null
  };
}

// CREATE: adds a place to a journey and returns its new id.
export async function addStop(tripId, data) {
  const stop = cleanStop(data);
  if (!stop.title) throw new Error('A place needs a title.');

  const newPhotos = await preparePhotoRecords(data.photos);

  // One transaction: the place is saved with all of its photos, or not at all
  return db.transaction('rw', db.trips, db.stops, db.photos, async () => {
    // Make sure the journey exists, so a place can never point to nothing
    const trip = await db.trips.get(tripId);
    if (!trip) throw new Error('This journey no longer exists.');

    const now = Date.now();
    const stopId = await db.stops.add({ ...stop, tripId, createdAt: now, updatedAt: now });
    await db.photos.bulkAdd(newPhotos.map((photo) => ({ ...photo, stopId, tripId })));
    return stopId;
  });
}

// READ: one place with its photos, or undefined if it does not exist.
export async function getStop(id) {
  const stop = await db.stops.get(id);
  if (!stop) return undefined;
  const photosByStop = await getPhotosByStop('stopId', id);
  return { ...stop, photos: photosByStop.get(id) ?? [] };
}

// Travel order: by date, and on the same day in the order the places were added.
export function byTravelOrder(a, b) {
  return a.date.localeCompare(b.date) || a.createdAt - b.createdAt;
}

// READ: all places of one journey with their photos, in travel order.
export async function listStops(tripId) {
  const stops = await db.stops.where('tripId').equals(tripId).toArray();
  const photosByStop = await getPhotosByStop('tripId', tripId);
  return stops.sort(byTravelOrder).map((stop) => ({ ...stop, photos: photosByStop.get(stop.id) ?? [] }));
}

// UPDATE: changes the given fields of a place; fields not passed in keep
// their current value. tripId never changes.
//   data.photos - the photos the place should have now: new ones are added,
//                 missing ones are deleted, and the others are not touched
export async function updateStop(id, data) {
  const existing = await db.stops.get(id);
  if (!existing) throw new Error('This place no longer exists.');

  const stop = cleanStop({ ...existing, ...data });
  if (!stop.title) throw new Error('A place needs a title.');

  const newPhotos = await preparePhotoRecords(data.photos);

  await db.transaction('rw', db.stops, db.photos, async () => {
    await db.stops.update(id, { ...stop, updatedAt: Date.now() });
    if (!data.photos) return;

    const keptIds = data.photos.map((photo) => photo.id);
    const savedIds = await db.photos.where('stopId').equals(id).primaryKeys();
    await db.photos.bulkDelete(savedIds.filter((photoId) => !keptIds.includes(photoId)));
    await db.photos.bulkAdd(newPhotos.map((photo) => ({ ...photo, stopId: id, tripId: existing.tripId })));
  });
}

// DELETE: removes one place together with its photos.
export async function deleteStop(id) {
  await db.transaction('rw', db.stops, db.photos, async () => {
    await db.photos.where('stopId').equals(id).delete();
    await db.stops.delete(id);
  });
}
