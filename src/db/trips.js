import { db } from './db.js';
import { byTravelOrder } from './stops.js';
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
    coverPhoto: data.coverPhoto ?? null, // a Blob (image file) or null
  };
}

// CREATE: saves a new journey and returns its new id.
export async function addTrip(data) {
  const trip = cleanTrip(data);
  if (!trip.name) throw new Error('A journey needs a name.');

  const now = Date.now();
  return db.trips.add({ ...trip, createdAt: now, updatedAt: now });
}

// READ: one journey by id, or undefined if it does not exist.
export async function getTrip(id) {
  return db.trips.get(id);
}

// READ: all journeys, newest start date first.
export async function listTrips() {
  return db.trips.orderBy('startDate').reverse().toArray();
}

// READ: all journeys (newest first), each with its number of places, number of
// photos, route distance (for the cards on the home page) and the names of its
// places (so the search can find them).
export async function listTripSummaries() {
  // Two queries in total, no matter how many journeys there are
  const [trips, stops] = await Promise.all([listTrips(), db.stops.toArray()]);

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
      ...getTripStats(trip, tripStops),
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

  await db.trips.update(id, { ...trip, updatedAt: Date.now() });
}

// DELETE: removes a journey together with all of its places.
// Both deletes run in one transaction: either both succeed or neither does,
// so we never leave "orphan" places that belong to a deleted journey.
export async function deleteTrip(id) {
  await db.transaction('rw', db.trips, db.stops, async () => {
    await db.stops.where('tripId').equals(id).delete();
    await db.trips.delete(id);
  });
}
