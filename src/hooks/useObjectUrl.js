import { useEffect, useState } from 'react';

// Custom hook: turns a photo stored in IndexedDB (a Blob) into a URL that an
// <img> can show, e.g. "blob:http://localhost:5173/1f3c...".
//
// URL.createObjectURL keeps the image in memory until URL.revokeObjectURL is
// called. The cleanup function returned from useEffect runs when the photo
// changes or the component disappears, so memory is always released.
function useObjectUrl(blob) {
  const [url, setUrl] = useState(null);

  useEffect(() => {
    if (!blob) {
      setUrl(null);
      return undefined;
    }
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [blob]);

  return url;
}

export default useObjectUrl;
