// Validation rules for the journey form.
// These are plain functions with no React inside, so the same rules could be
// reused anywhere (e.g. when importing a backup) and are easy to test.

export const TRIP_LIMITS = {
  name: 80,
  destination: 80,
  description: 1000,
};

// Checks the form values and returns an object of error messages,
// e.g. { name: 'Give your journey a name.' }. An empty object means "valid".
export function validateTrip(values) {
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

  if (values.description.length > TRIP_LIMITS.description) {
    errors.description = `Keep the description under ${TRIP_LIMITS.description} characters.`;
  }

  return errors;
}
