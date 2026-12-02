import { db } from './db.js';
import { listTrips } from './trips.js';
import { listStops } from './stops.js';
import { parseBackupText, toBackupText } from '../utils/backupFile.js';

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
  let added = 0;

  try {
    // One transaction: if anything fails, all changes are undone
    await db.transaction('rw', db.trips, db.stops, async () => {
      const existing = new Set((await db.trips.toArray()).map((trip) => trip.createdAt));

      for (const { trip, stops } of entries) {
        if (existing.has(trip.createdAt)) continue;
        // The journey gets a new id here, and its places must point to that new id
        const tripId = await db.trips.add(trip);
        await db.stops.bulkAdd(stops.map((stop) => ({ ...stop, tripId })));
        added += 1;
      }
    });
  } catch {
    throw new Error('The backup could not be saved. This device may be out of storage. Nothing was imported.');
  }

  return { added, skipped: entries.length - added };
}
