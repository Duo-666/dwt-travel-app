import { useEffect } from 'react';

// Custom hook: sets the browser tab title for the current page,
// e.g. "New journey · Inkpath".
function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Inkpath` : 'Inkpath';
  }, [title]);
}

export default useDocumentTitle;
