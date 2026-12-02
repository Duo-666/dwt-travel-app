import FormField from './FormField.jsx';
import FormActions from './FormActions.jsx';
import useForm from '../hooks/useForm.js';
import { validateStop, STOP_LIMITS } from '../utils/validation.js';
import { todayISO } from '../utils/format.js';

const FIELD_ORDER = ['title', 'date', 'note'];

// The place form, used for both "new" and "edit".
//   trip          - the journey this place belongs to (for the date range)
//   initialValues - the place being edited (or nothing for a new one)
//   onSubmit      - async function that saves the values
// It uses the same useForm hook as the journey form; only the fields differ.
function StopForm({ trip, initialValues, onSubmit, onCancel, submitLabel = 'Save place' }) {
  const { values, errorFor, inputProps, handleSubmit, saving, saveError, formRef } = useForm({
    initialValues: {
      title: initialValues?.title ?? '',
      date: initialValues?.date ?? defaultDate(trip),
      note: initialValues?.note ?? '',
      // Kept so they are saved back unchanged; GPS (step 5) and photo (step 6) will edit them
      lat: initialValues?.lat ?? null,
      lng: initialValues?.lng ?? null,
      accuracy: initialValues?.accuracy ?? null,
    },
    // validateStop also needs the journey, so wrap it in a function of the values only
    validate: (v) => validateStop(v, trip),
    onSubmit,
    fieldOrder: FIELD_ORDER,
    idPrefix: 'stop',
  });

  const lastDay = trip.endDate || trip.startDate;

  return (
    <form ref={formRef} className="form" onSubmit={handleSubmit} noValidate>
      <FormField id="stop-title" label="Place" required error={errorFor('title')}>
        <input
          {...inputProps('title')}
          type="text"
          className="input"
          placeholder="Li River cruise"
          maxLength={STOP_LIMITS.title + 20}
          autoComplete="off"
          required
        />
      </FormField>

      <FormField id="stop-date" label="Date" required error={errorFor('date')}>
        {/* min / max limit the date picker to the days of the journey */}
        <input {...inputProps('date')} type="date" className="input" min={trip.startDate} max={lastDay} required />
      </FormField>

      <FormField
        id="stop-note"
        label="Note"
        error={errorFor('note')}
        hint={`${values.note.length} / ${STOP_LIMITS.note}`}
      >
        <textarea
          {...inputProps('note')}
          className="input input--textarea"
          rows={5}
          placeholder="What did you see, eat, feel?"
        />
      </FormField>

      <FormActions saving={saving} saveError={saveError} submitLabel={submitLabel} onCancel={onCancel} />
    </form>
  );
}

// New places default to today if today is within the journey, otherwise its first day
function defaultDate(trip) {
  const today = todayISO();
  const lastDay = trip.endDate || trip.startDate;
  return today >= trip.startDate && today <= lastDay ? today : trip.startDate;
}

export default StopForm;
