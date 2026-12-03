import { formatDateRange, formatTripDay } from './format.js';
import { formatKm } from './geo.js';
import { getDistanceKm } from './stats.js';

// Turns a journey into something that can be sent to another app.

// Chrome refuses to share more than 10 files at once
export const MAX_SHARED_PHOTOS = 10;

// A short text version of the journey.
// Notes and exact coordinates are left out on purpose: they are private, and a
// shared message cannot be taken back.
export function buildShareText(trip, stops) {
  const distanceKm = getDistanceKm(stops);
  const dates = formatDateRange(trip.startDate, trip.endDate);

  const lines = [trip.name, [trip.destination, dates].filter(Boolean).join(' · ')];
  if (trip.description) lines.push('', trip.description);
  if (stops.length > 0) {
    lines.push('', ...stops.map((stop) => `${formatTripDay(trip.startDate, stop.date)}: ${stop.title}`));
  }
  if (distanceKm !== null) lines.push('', `Distance: ${formatKm(distanceKm)} in a straight line`);
  lines.push('', 'Recorded with Inkpath');

  return lines.join('\n');
}

// The cover and the photos of the places as named files. Photos are plain Blobs,
// but the share menu needs File objects with a name.
export function buildShareFiles(trip, stops) {
  return [trip.coverPhoto, ...stops.flatMap((stop) => stop.photos.map((photo) => photo.blob))]
    .filter(Boolean)
    .slice(0, MAX_SHARED_PHOTOS)
    .map((blob, index) => new File([blob], `inkpath-${index + 1}.jpg`, { type: 'image/jpeg' }));
}
