import { useState } from 'react';
import FormField from './FormField.jsx';
import FormActions from './FormActions.jsx';
import LocationField from './LocationField.jsx';
import PhotoListField from './PhotoListField.jsx';
import useForm from '../hooks/useForm.js';
import { validateStop, STOP_LIMITS } from '../utils/validation.js';
import { todayISO } from '../utils/format.js';

// Screen order, used to move focus to the first field with an error
const FIELD_ORDER = ['title', 'date', 'lat', 'lng', 'note'];

// The place form, used for both "new" and "edit".
//   trip          - the journey this place belongs to (for the date range)
//   initialValues - the place being edited (or nothing for a new one)
//   onSubmit      - async function that saves the values
// It uses the same useForm hook as the journey form; only the fields differ.
function StopForm({ trip, initialValues, onSubmit, onCancel, submitLabel = 'Save place' }) {
  // True while a photo is being resized; Save is disabled until it is ready
  const [photoBusy, setPhotoBusy] = useState(false);
  const form = useForm({
    initialValues: {
      title: initialValues?.title ?? '',
      date: initialValues?.date ?? defaultDate(trip),
      note: initialValues?.note ?? '',
      // Coordinates are kept as text while editing (so they can be typed by hand);
      // the data layer turns them back into numbers when saving
      lat: initialValues?.lat != null ? String(initialValues.lat) : '',
      lng: initialValues?.lng != null ? String(initialValues.lng) : '',
      accuracy: initialValues?.accuracy ?? null,
      photos: initialValues?.photos ?? [], // list of { id, blob }
    },
    // validateStop also needs the journey, so wrap it in a function of the values only
    validate: (v) => validateStop(v, trip),
    onSubmit,
    fieldOrder: FIELD_ORDER,
    idPrefix: 'stop',
  });
  const { values, setValue, errorFor, inputProps, handleSubmit, saving, saveError, formRef } = form;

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

      {/* Device API: GPS location */}
      <LocationField form={form} />

      {/* Device API: camera */}
      <PhotoListField
        value={values.photos}
        onChange={(photos) => setValue('photos', photos)}
        onBusyChange={setPhotoBusy}
      />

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

      <FormActions
        saving={saving}
        busy={photoBusy}
        saveError={saveError}
        submitLabel={submitLabel}
        onCancel={onCancel}
      />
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
