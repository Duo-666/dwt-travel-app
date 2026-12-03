import { useEffect, useState } from 'react';
import FormField from './FormField.jsx';
import Icon from './Icon.jsx';
import useGeolocation from '../hooks/useGeolocation.js';

// Above this accuracy radius (metres) we warn that the position is rough
const LOW_ACCURACY_M = 100;

// The "Location" part of the place form.
// One button records the device's current GPS position into the form.
// If GPS is not possible, the coordinates can also be typed by hand.
//   form - the object returned by useForm (values, setValue, inputProps, errorFor)
function LocationField({ form }) {
  const { values, setValue, inputProps, errorFor } = form;
  const { status, position, error, locate } = useGeolocation();
  const [showManual, setShowManual] = useState(false);

  // Only show the saved position when both coordinates are real numbers
  // (while someone is typing "abc" by hand we show nothing instead of "NaN")
  const hasLocation =
    values.lat !== '' && values.lng !== '' && Number.isFinite(Number(values.lat)) && Number.isFinite(Number(values.lng));
  const accuracy = values.accuracy;

  // When a new GPS position arrives, copy it into the form
  useEffect(() => {
    if (status === 'success' && position) {
      setValue('lat', position.lat.toFixed(6)); // 6 decimals is about 10 cm
      setValue('lng', position.lng.toFixed(6));
      setValue('accuracy', position.accuracy);
    }
    // Only react to a new position (setValue is the same function every time)
  }, [status, position]);

  // If this device cannot give a location at all, open manual entry straight away
  useEffect(() => {
    if (error?.reason === 'unsupported' || error?.reason === 'insecure') setShowManual(true);
  }, [error]);

  // If a hand-typed coordinate is invalid when saving, make sure the field is visible
  const coordError = errorFor('lat') || errorFor('lng');
  useEffect(() => {
    if (coordError) setShowManual(true);
  }, [coordError]);

  function clearLocation() {
    setValue('lat', '');
    setValue('lng', '');
    setValue('accuracy', null);
  }

  // Typing a coordinate by hand means we no longer know its accuracy
  function manualProps(field) {
    const props = inputProps(field);
    return {
      ...props,
      type: 'text',
      // No inputMode="decimal": the iPhone's decimal keyboard has no minus key
      autoComplete: 'off',
      autoCorrect: 'off',
      spellCheck: false,
      onChange: (event) => {
        setValue(field, tidyNumber(event.target.value));
        setValue('accuracy', null);
      },
    };
  }

  const locating = status === 'locating';
  const mapUrl = hasLocation
    ? `https://www.openstreetmap.org/?mlat=${values.lat}&mlon=${values.lng}#map=16/${values.lat}/${values.lng}`
    : null;

  return (
    <fieldset className="location">
      <legend className="field__label">Location</legend>

      {/* Current value */}
      {hasLocation ? (
        <div className="location__value">
          <Icon name="pin" size={22} />
          <div>
            <p className="location__coords">
              {Number(values.lat).toFixed(5)}, {Number(values.lng).toFixed(5)}
            </p>
            <p className="location__detail">
              {accuracy !== null ? `Accurate to about ${formatDistance(accuracy)}` : 'Entered by hand'} ·{' '}
              <a href={mapUrl} target="_blank" rel="noreferrer">
                View on map
              </a>
            </p>
          </div>
        </div>
      ) : (
        <p className="location__empty">No location saved for this place yet.</p>
      )}

      {accuracy !== null && accuracy > LOW_ACCURACY_M && (
        <p className="location__warning">
          The position is rough (±{formatDistance(accuracy)}). For a better fix, step outside and try again.
        </p>
      )}

      {/* Error from the GPS request */}
      {status === 'error' && (
        <p className="location__error" role="alert">
          {error.message}
        </p>
      )}

      {/* aria-live announces "Finding your position…" to screen readers */}
      <p className="visually-hidden" aria-live="polite">
        {locating ? 'Finding your position…' : status === 'success' ? 'Location recorded.' : ''}
      </p>

      <div className="location__actions">
        <button type="button" className="btn btn--ghost btn--small" onClick={locate} disabled={locating}>
          {locating ? <span className="location__spinner" aria-hidden="true" /> : <Icon name="locate" size={18} />}
          {locating ? 'Finding you…' : hasLocation ? 'Update to current location' : 'Use my current location'}
        </button>
        {hasLocation && !locating && (
          <button type="button" className="btn btn--ghost btn--small" onClick={clearLocation}>
            Remove
          </button>
        )}
      </div>

      <button
        type="button"
        className="link-btn"
        aria-expanded={showManual}
        onClick={() => setShowManual((open) => !open)}
      >
        {showManual ? 'Hide coordinates' : 'Enter coordinates by hand'}
      </button>

      {showManual && (
        <div className="form__row">
          <FormField id="stop-lat" label="Latitude" error={errorFor('lat')} hint="−90 to 90">
            <input {...manualProps('lat')} className="input" placeholder="25.2736" />
          </FormField>
          <FormField id="stop-lng" label="Longitude" error={errorFor('lng')} hint="−180 to 180">
            <input {...manualProps('lng')} className="input" placeholder="110.2900" />
          </FormField>
        </div>
      )}
    </fieldset>
  );
}

// Phone keyboards can type other kinds of minus and point (− – — － and 。 ．),
// which JavaScript does not read as part of a number
function tidyNumber(text) {
  return text.replace(/[−–—－]/g, '-').replace(/[。．]/g, '.');
}

// 12 -> '12 m', 1500 -> '1.5 km'
function formatDistance(metres) {
  return metres < 1000 ? `${metres} m` : `${(metres / 1000).toFixed(1)} km`;
}

export default LocationField;
