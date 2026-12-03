import { useState } from 'react';
import Icon from './Icon.jsx';
import PhotoImage from './PhotoImage.jsx';
import PhotoPicker from './PhotoPicker.jsx';
import { STOP_LIMITS } from '../utils/validation.js';

// The photos of a place: add several, look at them, remove them one by one.
//   value        - list of photos: { id, blob }, or { blob } when not saved yet
//   onChange     - called with the new list
//   onBusyChange - see PhotoPicker
// Nothing is written to the database until the form is saved, so Cancel undoes everything.
function PhotoListField({ value, onChange, onBusyChange }) {
  const [busy, setBusy] = useState(false);

  function handleBusy(isBusy) {
    setBusy(isBusy);
    onBusyChange(isBusy);
  }

  return (
    <fieldset className="photo-field">
      <legend className="field__label">
        Photos ({value.length} / {STOP_LIMITS.photos})
      </legend>

      {value.length > 0 ? (
        <ul className="photo-grid">
          {value.map((photo, index) => (
            <li key={photo.id ?? `new-${index}`} className="photo-grid__item">
              <PhotoImage blob={photo.blob} alt={`Photo ${index + 1}`} />
              <button
                type="button"
                className="photo-grid__remove"
                aria-label={`Remove photo ${index + 1}`}
                onClick={() => onChange(value.filter((other) => other !== photo))}
                disabled={busy}
              >
                <Icon name="trash" size={20} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="photo-field__empty">
          <Icon name="camera" size={30} />
          <span>No photos yet</span>
        </div>
      )}

      <PhotoPicker
        max={STOP_LIMITS.photos - value.length}
        takeLabel="Take photo"
        chooseLabel="Choose from gallery"
        onPhotos={(blobs) => onChange([...value, ...blobs.map((blob) => ({ blob }))])}
        onBusyChange={handleBusy}
      />
    </fieldset>
  );
}

export default PhotoListField;
