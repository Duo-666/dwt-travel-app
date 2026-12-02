import { useRef, useState } from 'react';
import FormField, { fieldIds } from './FormField.jsx';
import { validateTrip, TRIP_LIMITS } from '../utils/validation.js';
import { todayISO } from '../utils/format.js';

const EMPTY_TRIP = {
  name: '',
  destination: '',
  startDate: '',
  endDate: '',
  description: '',
};

// Order used to find the first field with an error
const FIELD_ORDER = ['name', 'destination', 'startDate', 'endDate', 'description'];

// The journey form, used for both "new" and "edit".
//   initialValues - the journey being edited (or nothing for a new one)
//   onSubmit      - async function that saves the values; the page decides
//                   whether that means addTrip or updateTrip
//   submitLabel   - text of the save button
function TripForm({ initialValues, onSubmit, onCancel, submitLabel = 'Save journey' }) {
  // Controlled form: React state is the single source of truth for every input
  const [values, setValues] = useState(() => ({
    ...EMPTY_TRIP,
    startDate: todayISO(), // a sensible default for a new journey
    ...pickFormFields(initialValues),
  }));
  const [touched, setTouched] = useState({}); // fields the user has left at least once
  const [submitted, setSubmitted] = useState(false); // has the user tried to save?
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const formRef = useRef(null);

  // Errors are worked out from the current values on every render,
  // so they can never be out of date with what is on screen.
  const errors = validateTrip(values);

  // Only show an error once the user has finished with that field, or pressed Save.
  // This avoids shouting "required!" while someone is still typing.
  const errorFor = (field) => (touched[field] || submitted ? errors[field] : undefined);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }

  async function handleSubmit(event) {
    event.preventDefault(); // stop the browser from reloading the page
    setSubmitted(true);
    setSaveError('');

    const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
    if (firstInvalid) {
      // Move the keyboard / screen reader to the first problem
      formRef.current.elements[firstInvalid]?.focus();
      return;
    }

    setSaving(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setSaveError(err.message || 'Something went wrong while saving. Try again.');
      setSaving(false);
    }
  }

  // Props shared by every input: value, change/blur handlers and accessibility links
  const inputProps = (field) => {
    const { errorId, hintId } = fieldIds(`trip-${field}`);
    const error = errorFor(field);
    return {
      id: `trip-${field}`,
      name: field,
      value: values[field],
      onChange: handleChange,
      onBlur: handleBlur,
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? errorId : hintId,
    };
  };

  return (
    // noValidate turns off the browser's own pop-up messages, so ours are used instead
    <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
      <FormField id="trip-name" label="Name" required error={errorFor('name')}>
        <input
          {...inputProps('name')}
          type="text"
          className="input"
          placeholder="Autumn in Guilin"
          maxLength={TRIP_LIMITS.name + 20}
          autoComplete="off"
          required
        />
      </FormField>

      <FormField id="trip-destination" label="Destination" required error={errorFor('destination')}>
        <input
          {...inputProps('destination')}
          type="text"
          className="input"
          placeholder="Guilin, China"
          maxLength={TRIP_LIMITS.destination + 20}
          required
        />
      </FormField>

      <div className="form__row">
        <FormField id="trip-startDate" label="Start date" required error={errorFor('startDate')}>
          <input {...inputProps('startDate')} type="date" className="input" required />
        </FormField>

        <FormField id="trip-endDate" label="End date" error={errorFor('endDate')} hint="Optional">
          {/* min greys out days before the start date in the date picker */}
          <input {...inputProps('endDate')} type="date" className="input" min={values.startDate || undefined} />
        </FormField>
      </div>

      <FormField
        id="trip-description"
        label="Description"
        error={errorFor('description')}
        hint={`${values.description.length} / ${TRIP_LIMITS.description}`}
      >
        <textarea
          {...inputProps('description')}
          className="input input--textarea"
          rows={4}
          placeholder="What was this journey about?"
        />
      </FormField>

      {saveError && (
        <p className="form__save-error" role="alert">
          {saveError}
        </p>
      )}

      <div className="form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}

// Takes only the form fields from a stored journey (it also has id, timestamps, photo...)
function pickFormFields(trip) {
  if (!trip) return {};
  return Object.fromEntries(FIELD_ORDER.map((field) => [field, trip[field] ?? '']));
}

export default TripForm;
