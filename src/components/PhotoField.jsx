import { useState } from 'react';
import Icon from './Icon.jsx';
import PhotoPicker from './PhotoPicker.jsx';
import useObjectUrl from '../hooks/useObjectUrl.js';

// One photo with a preview that can be replaced or removed (the cover of a journey).
//   label        - heading of the field, e.g. "Cover photo"
//   value        - the current photo (a Blob) or null
//   onChange     - called with the new Blob, or null when removed
//   onBusyChange - see PhotoPicker
function PhotoField({ label, value, onChange, onBusyChange }) {
  const [busy, setBusy] = useState(false);
  const previewUrl = useObjectUrl(value);

  function handleBusy(isBusy) {
    setBusy(isBusy);
    onBusyChange(isBusy);
  }

  return (
    <fieldset className="photo-field">
      <legend className="field__label">{label}</legend>

      {previewUrl ? (
        <img src={previewUrl} alt={`${label} preview`} className="photo-field__preview" />
      ) : (
        <div className="photo-field__empty">
          <Icon name="camera" size={30} />
          <span>No photo yet</span>
        </div>
      )}

      <PhotoPicker
        max={1}
        takeLabel={value ? 'Retake photo' : 'Take photo'}
        chooseLabel={value ? 'Choose another' : 'Choose from gallery'}
        onPhotos={([photo]) => onChange(photo)}
        onBusyChange={handleBusy}
      >
        {value && (
          <button type="button" className="btn btn--ghost btn--small" onClick={() => onChange(null)} disabled={busy}>
            Remove
          </button>
        )}
      </PhotoPicker>
    </fieldset>
  );
}

export default PhotoField;
