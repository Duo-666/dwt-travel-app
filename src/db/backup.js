import { db } from './db.js';
import { listTrips } from './trips.js';
import { listStops } from './stops.js';
import { preparePhotoRecords } from './photos.js';
import { parseBackupText, toBackupText } from '../utils/backupFile.js';
import { photoToRecord } from '../utils/photoData.js';

// Saves every journey, with its places and photos, into one JSON file.
export async function exportBackup() {
  const entries = [];
  for (const trip of await listTrips()) {
    entries.push({ trip, stops: await listStops(trip.id) });
  }
  const text = await toBackupText(entries);
  return { file: new Blob([text], { type: 'application/json' }), tripCount: entries.length };
}

// Adds the journeys of a backup file to this device.
// Nothing is ever deleted or overwritten: a journey that is already here
// (same creation time) is skipped, so importing the same file twice is safe.
export async function importBackup(file) {
  // The whole file is read and checked before the database is touched
  const entries = parseBackupText(await file.text());
  // Photos become bytes here, because a transaction cannot wait for that
  for (const { trip, stops } of entries) {
    trip.coverPhoto = await photoToRecord(trip.coverPhoto);
    for (const stop of stops) stop.photos = await preparePhotoRecords(stop.photos);
  }
  let added = 0;

  try {
    // One transaction: if anything fails, all changes are undone
    await db.transaction('rw', db.trips, db.stops, db.photos, async () => {
      const existing = new Set((await db.trips.toArray()).map((trip) => trip.createdAt));

      for (const { trip, stops } of entries) {
        if (existing.has(trip.createdAt)) continue;
        // The journey gets a new id here, and its places must point to that new id
        const tripId = await db.trips.add(trip);
        for (const { photos, ...stop } of stops) {
          const stopId = await db.stops.add({ ...stop, tripId });
          await db.photos.bulkAdd(photos.map((photo) => ({ ...photo, stopId, tripId })));
        }
        added += 1;
      }
    });
  } catch {
    throw new Error('The backup could not be saved. This device may be out of storage. Nothing was imported.');
  }

  return { added, skipped: entries.length - added };
}
