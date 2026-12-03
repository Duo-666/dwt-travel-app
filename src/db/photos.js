import { db } from './db.js';
import { photoToRecord, recordToPhoto } from '../utils/photoData.js';
import { STOP_LIMITS } from '../utils/validation.js';

// Data access layer for the photos of places. They have their own table, so changing the
// text of a place never writes its photos again.
// In the app a photo is { id, blob }. A photo that is not saved yet has no id.

// Turns new photos into bytes, ready to be saved. Call this before a transaction.
export async function preparePhotoRecords(photos = []) {
  if (photos.length > STOP_LIMITS.photos) {
    throw new Error(`A place can have up to ${STOP_LIMITS.photos} photos.`);
  }
  return Promise.all(photos.filter((photo) => !photo.id).map((photo) => photoToRecord(photo.blob)));
}

// READ: the photos of some places as a Map: stopId -> [{ id, blob }, ...], oldest first.
//   field, value - which photos to read, e.g. 'tripId', 3
export async function getPhotosByStop(field, value) {
  const records = await db.photos.where(field).equals(value).toArray();
  const photosByStop = new Map();
  for (const record of records) {
    if (!photosByStop.has(record.stopId)) photosByStop.set(record.stopId, []);
    photosByStop.get(record.stopId).push({ id: record.id, blob: recordToPhoto(record) });
  }
  return photosByStop;
}

// READ: number of photos of every journey as a Map: tripId -> number.
// keys() reads only the index, so no photo is loaded just to be counted.
export async function countPhotosByTrip() {
  const counts = new Map();
  for (const tripId of await db.photos.orderBy('tripId').keys()) {
    counts.set(tripId, (counts.get(tripId) ?? 0) + 1);
  }
  return counts;
}
