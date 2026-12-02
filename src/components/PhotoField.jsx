import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import useObjectUrl from '../hooks/useObjectUrl.js';
import { preparePhoto } from '../utils/image.js';

// Device API 2: Camera.
// Lets the user take or choose a photo, preview it, replace it or remove it.
//   label        - heading of the field, e.g. "Photo"
//   value        - the current photo (a Blob) or null
//   onChange     - called with the new Blob, or null when removed
//   onBusyChange - tells the form when a photo is being processed,
//                  so it cannot be saved before the photo is ready
function PhotoField({ label, value, onChange, onBusyChange }) {
  const cameraRef = useRef(null);
  const galleryRef = useRef(null);
  const activeRef = useRef(true); // false once the user has left the form
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const previewUrl = useObjectUrl(value);

  useEffect(() => {
    activeRef.current = true;
    return () => {
      activeRef.current = false;
    };
  }, []);

  async function handleFile(event) {
    const file = event.target.files[0];
    // Reset the input, so choosing the same file again still triggers onChange
    event.target.value = '';
    if (!file) return; // the user closed the camera without taking a photo

    setError('');
    setProcessing(true);
    onBusyChange(true);
    try {
      const photo = await preparePhoto(file);
      if (activeRef.current) onChange(photo);
    } catch (err) {
      // The previous photo (if any) is kept
      if (activeRef.current) setError(err.message);
    } finally {
      if (activeRef.current) {
        setProcessing(false);
        onBusyChange(false);
      }
    }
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

      {error && (
        <p className="location__error" role="alert">
          {error}
        </p>
      )}

      {/* capture="environment" opens the back camera directly on a phone.
          On a computer it is ignored and a normal file picker opens. */}
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        hidden
        onChange={handleFile}
        data-source="camera"
      />
      {/* The same input without "capture" opens the photo gallery */}
      <input ref={galleryRef} type="file" accept="image/*" hidden onChange={handleFile} data-source="gallery" />

      <div className="location__actions">
        <button
          type="button"
          className="btn btn--ghost btn--small"
          onClick={() => cameraRef.current.click()}
          disabled={processing}
        >
          <Icon name="camera" size={18} />
          {value ? 'Retake photo' : 'Take photo'}
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--small"
          onClick={() => galleryRef.current.click()}
          disabled={processing}
        >
          {value ? 'Choose another' : 'Choose from gallery'}
        </button>
        {value && (
          <button
            type="button"
            className="btn btn--ghost btn--small"
            onClick={() => {
              setError('');
              onChange(null);
            }}
            disabled={processing}
          >
            Remove
          </button>
        )}
      </div>

      <p className="photo-field__status" aria-live="polite">
        {processing ? 'Preparing photo…' : ''}
      </p>
    </fieldset>
  );
}

export default PhotoField;
