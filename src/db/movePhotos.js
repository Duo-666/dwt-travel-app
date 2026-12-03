import { photoToRecord } from '../utils/photoData.js';

// Version 1 of the app kept one photo as a Blob inside each place. This moves those photos
// to the photos table, and turns old cover photos into bytes. It runs when the database is
// opened and does nothing once everything has been moved.
//
// A photo that cannot be read stays where it is and is tried again the next time the app
// starts, so nothing is lost and the app always opens.
export async function moveOldPhotos(db) {
  const oldCovers = await db.trips.filter((trip) => trip.coverPhoto instanceof Blob).toArray();
  for (const trip of oldCovers) {
    try {
      await db.trips.update(trip.id, { coverPhoto: await photoToRecord(trip.coverPhoto) });
    } catch {
      // tried again next time
    }
  }

  const oldStops = await db.stops.filter((stop) => stop.photo instanceof Blob).toArray();
  for (const { id, tripId, photo } of oldStops) {
    try {
      const record = await photoToRecord(photo);
      // One transaction: the photo is never in both places, or in neither
      await db.transaction('rw', db.stops, db.photos, async () => {
        const current = await db.stops.get(id);
        if (!current?.photo) return; // already moved by another open tab
        await db.photos.add({ ...record, stopId: id, tripId });
        await db.stops.update(id, { photo: undefined }); // undefined removes the field
      });
    } catch {
      // tried again next time
    }
  }
}
