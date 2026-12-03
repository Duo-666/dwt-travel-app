import { formatDate } from './format.js';

// Validation rules for the journey and place forms.
// These are plain functions with no React inside, so the same rules are also
// used when importing a backup, and they are easy to test.

export const STOP_LIMITS = {
  title: 80,
  note: 2000,
  photos: 6,
};

// Checks the place form. `trip` is the journey the place belongs to, so the
// date can be checked against the journey's own dates.
export function validateStop(values, trip) {
  const errors = {};
  const title = values.title.trim();

  if (!title) {
    errors.title = 'Give this place a name.';
  } else if (title.length > STOP_LIMITS.title) {
    errors.title = `Keep the name under ${STOP_LIMITS.title} characters.`;
  }

  if (!values.date) {
    errors.date = 'Choose the day you were here.';
  } else if (trip) {
    const end = trip.endDate || trip.startDate;
    if (values.date < trip.startDate || values.date > end) {
      errors.date = 'This day is outside the journey’s dates. Change the date, or edit the journey first.';
    }
  }

  // Location is optional, but if one coordinate is given both must be valid
  const lat = String(values.lat ?? '').trim();
  const lng = String(values.lng ?? '').trim();
  if (lat || lng) {
    const latError = checkCoordinate(lat, 90, 'Latitude', '25.2736');
    const lngError = checkCoordinate(lng, 180, 'Longitude', '110.2900');
    if (latError) errors.lat = latError;
    if (lngError) errors.lng = lngError;
  }

  if (values.note.length > STOP_LIMITS.note) {
    errors.note = `Keep the note under ${STOP_LIMITS.note} characters.`;
  }

  return errors;
}

// A coordinate must be a number between -limit and +limit
function checkCoordinate(text, limit, label, example) {
  if (!text) return `${label} is missing.`;
  const n = Number(text);
  if (!Number.isFinite(n)) return `${label} must be a number, like ${example}.`;
  if (n < -limit || n > limit) return `${label} must be between −${limit} and ${limit}.`;
  return null;
}

export const TRIP_LIMITS = {
  name: 80,
  destination: 80,
  description: 1000,
};

// Checks the form values and returns an object of error messages,
// e.g. { name: 'Give your journey a name.' }. An empty object means "valid".
// `stops` are the places already saved in this journey: its dates must still include them.
export function validateTrip(values, stops = []) {
  const errors = {};
  const name = values.name.trim();
  const destination = values.destination.trim();

  if (!name) {
    errors.name = 'Give your journey a name.';
  } else if (name.length > TRIP_LIMITS.name) {
    errors.name = `Keep the name under ${TRIP_LIMITS.name} characters.`;
  }

  if (!destination) {
    errors.destination = 'Where did you go?';
  } else if (destination.length > TRIP_LIMITS.destination) {
    errors.destination = `Keep the destination under ${TRIP_LIMITS.destination} characters.`;
  }

  if (!values.startDate) {
    errors.startDate = 'Choose the day the journey began.';
  }

  // Dates are 'YYYY-MM-DD' strings, so comparing them as text compares them in time order
  if (values.endDate && values.startDate && values.endDate < values.startDate) {
    errors.endDate = 'The end date cannot be before the start date.';
  }

  // Only compare with the places when the dates themselves are fine
  if (!errors.startDate && !errors.endDate) {
    const lastDay = values.endDate || values.startDate; // no end date means a one-day journey
    const tooEarly = stops.find((stop) => stop.date < values.startDate);
    const tooLate = stops.find((stop) => stop.date > lastDay);
    if (tooEarly) {
      errors.startDate = `“${tooEarly.title}” is on ${formatDate(tooEarly.date)}, before this date. Start earlier, or change that place first.`;
    }
    if (tooLate) {
      errors.endDate = `“${tooLate.title}” is on ${formatDate(tooLate.date)}, after the journey ends. End later, or change that place first.`;
    }
  }

  if (values.description.length > TRIP_LIMITS.description) {
    errors.description = `Keep the description under ${TRIP_LIMITS.description} characters.`;
  }

  return errors;
}
