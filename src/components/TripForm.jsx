import { useState } from 'react';
import FormField from './FormField.jsx';
import FormActions from './FormActions.jsx';
import PhotoField from './PhotoField.jsx';
import useForm from '../hooks/useForm.js';
import { validateTrip, TRIP_LIMITS } from '../utils/validation.js';
import { todayISO } from '../utils/format.js';

const FIELD_ORDER = ['name', 'destination', 'startDate', 'endDate', 'description'];

// The journey form, used for both "new" and "edit".
//   initialValues - the journey being edited (or nothing for a new one)
//   stops         - the places already in the journey (its dates must include them)
//   onSubmit      - async function that saves the values; the page decides
//                   whether that means addTrip or updateTrip
//   submitLabel   - text of the save button
// All form behaviour (state, validation, saving) comes from the useForm hook.
function TripForm({ initialValues, stops = [], onSubmit, onCancel, submitLabel = 'Save journey' }) {
  // True while a photo is being resized; Save is disabled until it is ready
  const [photoBusy, setPhotoBusy] = useState(false);
  const { values, setValue, errorFor, inputProps, handleSubmit, saving, saveError, formRef } = useForm({
    initialValues: {
      name: initialValues?.name ?? '',
      destination: initialValues?.destination ?? '',
      startDate: initialValues?.startDate ?? todayISO(), // a sensible default for a new journey
      endDate: initialValues?.endDate ?? '',
      description: initialValues?.description ?? '',
      coverPhoto: initialValues?.coverPhoto ?? null, // a Blob or null
    },
    // validateTrip also needs the places, so wrap it in a function of the values only
    validate: (v) => validateTrip(v, stops),
    onSubmit,
    fieldOrder: FIELD_ORDER,
    idPrefix: 'trip',
  });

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

      <PhotoField
        label="Cover photo"
        value={values.coverPhoto}
        onChange={(photo) => setValue('coverPhoto', photo)}
        onBusyChange={setPhotoBusy}
      />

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

export default TripForm;
