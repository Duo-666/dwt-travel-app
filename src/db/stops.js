import { db } from './db.js';

// Data access layer for places (stops) on a journey.

// Converts a value to a number, or null if it is empty or not a valid number.
function toNumberOrNull(value) {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

// Keeps only the fields a place is allowed to have and tidies them up.
function cleanStop(data) {
  return {
    title: data.title?.trim() ?? '',
    note: data.note?.trim() ?? '',
    date: data.date || '',
    lat: toNumberOrNull(data.lat),           // latitude from the GPS, or null
    lng: toNumberOrNull(data.lng),           // longitude from the GPS, or null
    accuracy: toNumberOrNull(data.accuracy), // GPS accuracy in metres, or null
    photo: data.photo ?? null,               // a Blob (image file) or null
  };
}

// CREATE: adds a place to a journey and returns its new id.
export async function addStop(tripId, data) {
  const stop = cleanStop(data);
  if (!stop.title) throw new Error('A place needs a title.');

  // Make sure the journey exists, so a place can never point to nothing
  const trip = await db.trips.get(tripId);
  if (!trip) throw new Error('This journey no longer exists.');

  const now = Date.now();
  return db.stops.add({ ...stop, tripId, createdAt: now, updatedAt: now });
}

// READ: one place by id, or undefined if it does not exist.
export async function getStop(id) {
  return db.stops.get(id);
}

// READ: all places of one journey, in date order (then in the order they were added).
export async function listStops(tripId) {
  const stops = await db.stops.where('tripId').equals(tripId).toArray();
  return stops.sort((a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt);
}

// UPDATE: replaces the editable fields of a place. tripId never changes.
export async function updateStop(id, data) {
  const stop = cleanStop(data);
  if (!stop.title) throw new Error('A place needs a title.');

  const updated = await db.stops.update(id, { ...stop, updatedAt: Date.now() });
  if (!updated) throw new Error('This place no longer exists.');
}

// DELETE: removes one place.
export async function deleteStop(id) {
  await db.stops.delete(id);
}
