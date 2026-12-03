import { STOP_LIMITS, validateStop, validateTrip } from './validation.js';

// Converts journeys to the text of a backup file and back again.
// No database code here: db/backup.js reads and writes IndexedDB.

const FORMAT = 'inkpath-backup';
// Version 1 had one `photo` per place, version 2 has a list of `photos`. Both can be imported.
const VERSION = 2;

// ---------- Export ----------

// entries: [{ trip, stops }, ...] as stored in the database
export async function toBackupText(entries) {
  const journeys = [];
  for (const { trip, stops } of entries) {
    const places = [];
    for (const stop of stops) {
      // The ids are left out: the database gives new ones when importing
      const { id, tripId, photos, ...fields } = stop;
      places.push({ ...fields, photos: await Promise.all(photos.map((photo) => blobToDataUrl(photo.blob))) });
    }
    const { id, ...fields } = trip;
    journeys.push({ ...fields, coverPhoto: await blobToDataUrl(trip.coverPhoto), places });
  }
  return JSON.stringify({ format: FORMAT, version: VERSION, exportedAt: new Date().toISOString(), journeys });
}

// JSON can only hold text, so a photo becomes a text version of itself (base64)
function blobToDataUrl(blob) {
  if (!blob) return null;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('A photo could not be read, so no backup was made.'));
    reader.readAsDataURL(blob);
  });
}

// ---------- Import ----------

// Reads a backup file and returns [{ trip, stops }, ...].
// A file can be damaged or edited by hand, so nothing in it is trusted: every
// journey and place must pass the same rules as the forms, or the whole file is refused.
export function parseBackupText(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('This file is not an Inkpath backup.');
  }
  if (data?.format !== FORMAT || !Array.isArray(data.journeys)) {
    throw new Error('This file is not an Inkpath backup.');
  }
  if (data.version !== 1 && data.version !== VERSION) {
    throw new Error('This backup was made by a different version of Inkpath. Update the app and try again.');
  }
  return data.journeys.map(parseJourney);
}

function parseJourney(raw, index) {
  const trip = {
    name: toText(raw?.name),
    destination: toText(raw?.destination),
    startDate: toText(raw?.startDate),
    endDate: toText(raw?.endDate),
    description: toText(raw?.description),
  };
  const datesOk = isDate(trip.startDate) && (trip.endDate === '' || isDate(trip.endDate));
  const places = raw?.places ?? [];
  if (!datesOk || !Array.isArray(places) || hasErrors(validateTrip(trip))) {
    throw new Error(`Journey ${index + 1} in this backup is damaged. Nothing was imported.`);
  }

  return {
    trip: { ...trip, coverPhoto: dataUrlToBlob(raw.coverPhoto), ...parseTimes(raw) },
    stops: places.map((place) => parsePlace(place, trip.name)),
  };
}

function parsePlace(raw, tripName) {
  const stop = {
    title: toText(raw?.title),
    note: toText(raw?.note),
    date: toText(raw?.date),
    lat: raw?.lat ?? null,
    lng: raw?.lng ?? null,
    accuracy: raw?.accuracy ?? null,
  };
  const photos = raw?.photos ?? (raw?.photo ? [raw.photo] : []); // `photo`: version 1
  const photosOk = Array.isArray(photos) && photos.length <= STOP_LIMITS.photos && !photos.includes(null);
  if (!photosOk || !isDate(stop.date) || hasErrors(validateStop(stop))) {
    throw new Error(`A place in “${tripName}” is damaged. Nothing was imported.`);
  }
  return { ...stop, photos: photos.map((url) => ({ blob: dataUrlToBlob(url) })), ...parseTimes(raw) };
}

const toText = (value) => (typeof value === 'string' ? value : '');
const isDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text));
const hasErrors = (errors) => Object.keys(errors).length > 0;

// The original times are kept: places on the same day are sorted by createdAt
function parseTimes(raw) {
  const createdAt = Number.isFinite(raw.createdAt) ? raw.createdAt : Date.now();
  return { createdAt, updatedAt: Number.isFinite(raw.updatedAt) ? raw.updatedAt : createdAt };
}

// 'data:image/jpeg;base64,/9j/4AAQ...' -> Blob
function dataUrlToBlob(dataUrl) {
  if (dataUrl == null) return null;
  const [, type, base64] = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(dataUrl) ?? [];
  try {
    const binary = atob(base64); // throws if this is not valid base64
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    if (!type) throw new Error('Not a photo');
    return new Blob([bytes], { type });
  } catch {
    throw new Error('A photo in this backup is damaged. Nothing was imported.');
  }
}
