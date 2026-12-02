import { useCallback, useEffect, useRef, useState } from 'react';

// Device API 1: Geolocation.
// Custom hook that asks the device for its current GPS position on demand
// (only when the user presses a button, never automatically) and turns every
// possible problem into a clear message.
//
// Returns:
//   status   - 'idle' | 'locating' | 'success' | 'error'
//   position - { lat, lng, accuracy } after a success
//   error    - { reason, message } after an error
//   locate() - starts a new location request

// Options passed to the browser:
//   enableHighAccuracy - use GPS rather than only Wi-Fi / mobile network
//   timeout            - give up after 15 seconds instead of waiting forever
//   maximumAge         - a position from the last 30 seconds is fine to reuse
const OPTIONS = { enableHighAccuracy: true, timeout: 15000, maximumAge: 30000 };

// The browser reports errors as numbers; these are the standard codes
const ERROR_MESSAGES = {
  1: {
    reason: 'denied',
    message:
      'Location access is blocked. Allow location for this site in your browser settings, then try again.',
  },
  2: {
    reason: 'unavailable',
    message: 'Your position could not be found. Move outdoors or turn on GPS / location services, then try again.',
  },
  3: {
    reason: 'timeout',
    message: 'Finding your position took too long. Check that location services are on and try again.',
  },
};

// Checks, before asking, whether this browser can give us a location at all
function checkSupport() {
  if (!('geolocation' in navigator)) {
    return { reason: 'unsupported', message: 'This browser cannot share your location. You can type the coordinates instead.' };
  }
  // Browsers only allow location on secure pages (https:// or localhost)
  if (!window.isSecureContext) {
    return { reason: 'insecure', message: 'Location only works on a secure (https) page. Open the installed app or the https link.' };
  }
  return null;
}

function useGeolocation() {
  const [status, setStatus] = useState('idle');
  const [position, setPosition] = useState(null);
  const [error, setError] = useState(null);

  // If the user leaves the page while the GPS is still searching, the answer
  // arrives after the component is gone; this ref lets us ignore it.
  const activeRef = useRef(true);
  useEffect(() => {
    activeRef.current = true;
    return () => {
      activeRef.current = false;
    };
  }, []);

  const locate = useCallback(() => {
    const problem = checkSupport();
    if (problem) {
      setStatus('error');
      setError(problem);
      return;
    }

    setStatus('locating');
    setError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (!activeRef.current) return;
        setPosition({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          accuracy: Math.round(pos.coords.accuracy), // radius in metres
        });
        setStatus('success');
      },
      (err) => {
        if (!activeRef.current) return;
        setError(
          ERROR_MESSAGES[err.code] ?? { reason: 'unknown', message: 'Something went wrong while finding your position.' },
        );
        setStatus('error');
      },
      OPTIONS,
    );
  }, []);

  return { status, position, error, locate };
}

export default useGeolocation;
