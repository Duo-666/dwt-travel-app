import { useSyncExternalStore } from 'react';

function subscribe(listener) {
  window.addEventListener('online', listener);
  window.addEventListener('offline', listener);
  return () => {
    window.removeEventListener('online', listener);
    window.removeEventListener('offline', listener);
  };
}

// Custom hook: true while the device has a network connection.
function useOnlineStatus() {
  return useSyncExternalStore(subscribe, () => navigator.onLine);
}

export default useOnlineStatus;
