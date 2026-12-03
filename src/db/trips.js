import { db } from './db.js';
import { countPhotosByTrip } from './photos.js';
import { byTravelOrder } from './stops.js';
import { photoToRecord, recordToPhoto } from '../utils/photoData.js';
import { getTripStats } from '../utils/stats.js';

// Data access layer for journeys (trips).
// Pages and hooks call these functions instead of using `db` directly, so all
// database rules (which fields are saved, timestamps, deleting related places)
// live in one file.

// Turns an id from the URL ("3") into the number IndexedDB uses (3).
// Returns null for anything that is not a positive whole number.
export function toId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

// Keeps only the fields a journey is allowed to have and tidies them up,
// so stray values from a form never end up in the database.
function cleanTrip(data) {
  return {
    name: data.name?.trim() ?? '',
    destination: data.destination?.trim() ?? '',
    startDate: data.startDate || '',
    endDate: data.endDate || '',
    description: data.description?.trim() ?? '',
    coverPhoto: data.coverPhoto ?? null,
  };
}

// The cover is stored as bytes; the rest of the app gets a Blob it can show
const withCoverBlob = (trip) => trip && { ...trip, coverPhoto: recordToPhoto(trip.coverPhoto) };

// CREATE: saves a new journey and returns its new id.
export async function addTrip(data) {
  const trip = cleanTrip(data);
  if (!trip.name) throw new Error('A journey needs a name.');

  const coverPhoto = await photoToRecord(trip.coverPhoto);
  const now = Date.now();
  return db.trips.add({ ...trip, coverPhoto, createdAt: now, updatedAt: now });
}

// READ: one journey by id, or undefined if it does not exist.
export async function getTrip(id) {
  return withCoverBlob(await db.trips.get(id));
}

// READ: all journeys, newest start date first.
export async function listTrips() {
  const trips = await db.trips.orderBy('startDate').reverse().toArray();
  return trips.map(withCoverBlob);
}

// READ: all journeys (newest first), each with its number of places, number of
// photos, route distance (for the cards on the home page) and the names of its
// places (so the search can find them).
export async function listTripSummaries() {
  // Three queries in total, no matter how many journeys there are
  const [trips, stops, photoCounts] = await Promise.all([listTrips(), db.stops.toArray(), countPhotosByTrip()]);

  // Group the places by journey, keeping travel order inside each group
  const stopsByTrip = new Map();
  for (const stop of stops.sort(byTravelOrder)) {
    if (!stopsByTrip.has(stop.tripId)) stopsByTrip.set(stop.tripId, []);
    stopsByTrip.get(stop.tripId).push(stop);
  }

  return trips.map((trip) => {
    const tripStops = stopsByTrip.get(trip.id) ?? [];
    return {
      ...trip,
      ...getTripStats(trip, tripStops, photoCounts.get(trip.id) ?? 0),
      stopTitles: tripStops.map((stop) => stop.title),
    };
  });
}

// UPDATE: changes the given fields of an existing journey.
// Fields that are not passed in keep their current value, so for example
// saving the text form does not remove the cover photo.
export async function updateTrip(id, data) {
  const existing = await db.trips.get(id);
  if (!existing) throw new Error('This journey no longer exists.');

  const trip = cleanTrip({ ...existing, ...data });
  if (!trip.name) throw new Error('A journey needs a name.');

  const coverPhoto = await photoToRecord(trip.coverPhoto);
  await db.trips.update(id, { ...trip, coverPhoto, updatedAt: Date.now() });
}

// DELETE: removes a journey together with all of its places and photos.
// The deletes run in one transaction: either all succeed or none does,
// so we never leave "orphan" places or photos that belong to a deleted journey.
export async function deleteTrip(id) {
  await db.transaction('rw', db.trips, db.stops, db.photos, async () => {
    await db.photos.where('tripId').equals(id).delete();
    await db.stops.where('tripId').equals(id).delete();
    await db.trips.delete(id);
  });
}
