import { useCallback } from 'react';
import { useNavigate } from 'react-router';

// Custom hook: returns a function that goes back one page inside the app.
//
// navigate(-1) alone has two problems:
//   - if the page was opened directly (a shared link, or the installed app
//     starting on it), there is no previous app page, so Back would leave the app;
//   - after saving a form, pushing the detail page again would put the same
//     page twice in the history.
// React Router stores the position in its history as `idx`. If idx > 0 there is
// an earlier app page to return to; otherwise we replace the current page with
// a sensible fallback page.
function useGoBack(fallback = '/') {
  const navigate = useNavigate();

  return useCallback(() => {
    const idx = window.history.state?.idx ?? 0;
    if (idx > 0) {
      navigate(-1);
    } else {
      navigate(fallback, { replace: true });
    }
  }, [navigate, fallback]);
}

export default useGoBack;
