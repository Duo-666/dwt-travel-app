import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { preparePhoto } from '../utils/image.js';

// Device API 2: Camera.
// The "Take photo" and "Choose from gallery" buttons, used for cover photos and places.
// Every photo is made smaller before it is handed over.
//   max          - how many photos can still be added
//   onPhotos     - called with a list of new photos (Blobs)
//   onBusyChange - tells the form when photos are being processed,
//                  so it cannot be saved before they are ready
//   children     - extra buttons shown in the same row
function PhotoPicker({ max, takeLabel, chooseLabel, onPhotos, onBusyChange, children }) {
  const cameraRef = useRef(null);
  const galleryRef = useRef(null);
  const activeRef = useRef(true); // false once the user has left the form
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    activeRef.current = true;
    return () => {
      activeRef.current = false;
    };
  }, []);

  async function handleFiles(event) {
    const files = [...event.target.files];
    // Reset the input, so choosing the same file again still triggers onChange
    event.target.value = '';
    if (files.length === 0) return; // the user closed the camera without taking a photo

    setProcessing(true);
    onBusyChange(true);

    const photos = [];
    let problem = files.length > max ? `Only ${max} more could be added, so the others were left out.` : '';
    // One at a time: several large photos at once could use up the phone's memory
    for (const file of files.slice(0, max)) {
      try {
        photos.push(await preparePhoto(file));
      } catch (err) {
        problem = err.message; // the other photos are still added
      }
    }

    if (!activeRef.current) return;
    setError(problem);
    if (photos.length > 0) onPhotos(photos);
    setProcessing(false);
    onBusyChange(false);
  }

  return (
    <>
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
        onChange={handleFiles}
        data-source="camera"
      />
      {/* The same input without "capture" opens the photo gallery */}
      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        multiple={max > 1}
        hidden
        onChange={handleFiles}
        data-source="gallery"
      />

      <div className="location__actions">
        {max > 0 && (
          <>
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => cameraRef.current.click()}
              disabled={processing}
            >
              <Icon name="camera" size={18} />
              {takeLabel}
            </button>
            <button
              type="button"
              className="btn btn--ghost btn--small"
              onClick={() => galleryRef.current.click()}
              disabled={processing}
            >
              {chooseLabel}
            </button>
          </>
        )}
        {children}
      </div>

      <p className="photo-field__status" aria-live="polite">
        {processing ? 'Preparing photo…' : ''}
      </p>
    </>
  );
}

export default PhotoPicker;
