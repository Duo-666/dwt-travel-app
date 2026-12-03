import Dexie from 'dexie';
import { moveOldPhotos } from './movePhotos.js';

// The app's local database. It lives in the browser's IndexedDB on this device,
// so data stays after the app is closed, works offline, and never leaves the phone.
export const db = new Dexie('inkpath');

// Schema version 1.
// Each string lists the primary key first, then the fields that get an index.
// Only fields we search or sort by need an index; other fields (description,
// photos, coordinates...) are still saved, they just are not indexed.
//   ++id   auto-incrementing primary key (1, 2, 3, ...)
db.version(1).stores({
  // A journey (trip)
  //   name, destination, startDate, endDate ('YYYY-MM-DD'), description,
  //   coverPhoto (photo or null), createdAt, updatedAt (timestamps in ms)
  trips: '++id, name, startDate, updatedAt',

  // A place visited on a journey (stop). tripId links it to its journey.
  //   tripId, title, note, date ('YYYY-MM-DD'), lat, lng, accuracy (metres),
  //   createdAt, updatedAt
  stops: '++id, tripId, date',
});

// Schema version 2 adds a table, so a place can have several photos.
// Dexie upgrades existing databases by itself; tables that are not listed stay as they are.
db.version(2).stores({
  // One photo of a place: stopId, tripId, type ('image/jpeg'), data (the bytes)
  photos: '++id, stopId, tripId',
});

// Runs once each time the app opens the database, before any other query
db.on('ready', (readyDb) => moveOldPhotos(readyDb));

// Ask the browser to keep our data even when the device is low on storage.
// Without this, browsers may clear IndexedDB of sites that are rarely used.
// Installed PWAs are usually granted this automatically.
export async function requestPersistentStorage() {
  if (!navigator.storage?.persist) return false;
  try {
    if (await navigator.storage.persisted()) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}
