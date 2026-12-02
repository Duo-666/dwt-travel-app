import { useEffect, useState } from 'react';

// Works like useState for a piece of text, but also remembers it in the browser.
//   storageName - 'localStorage' (kept until deleted) or
//                 'sessionStorage' (kept until the app is closed)
// Only for small preferences. Journeys and photos are stored in IndexedDB.
function useStoredState(key, initialValue, storageName = 'localStorage') {
  // Passing a function means the storage is read once, not on every render
  const [value, setValue] = useState(() => {
    try {
      return window[storageName].getItem(key) ?? initialValue;
    } catch {
      return initialValue; // storage can be blocked by the browser's privacy settings
    }
  });

  useEffect(() => {
    try {
      window[storageName].setItem(key, value);
    } catch {
      // Not remembered, but the app still works
    }
  }, [key, value, storageName]);

  return [value, setValue];
}

export default useStoredState;
