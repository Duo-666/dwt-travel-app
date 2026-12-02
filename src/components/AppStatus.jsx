import { useEffect } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

// Messages about the installed version, shown just above the bottom navigation:
//   - a new version is ready   -> the user decides when to update
//   - saved for offline use    -> shown for a few seconds after the first visit
// useRegisterSW comes from vite-plugin-pwa and also registers the service worker.
function AppStatus() {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW();

  // "Ready offline" is only good news, so it goes away by itself
  useEffect(() => {
    if (!offlineReady) return undefined;
    const timer = setTimeout(() => setOfflineReady(false), 6000);
    return () => clearTimeout(timer);
  }, [offlineReady, setOfflineReady]);

  let content = null;
  if (needRefresh) {
    content = (
      <>
        <span>A new version of Inkpath is ready.</span>
        <button type="button" onClick={() => updateServiceWorker(true)}>
          Update
        </button>
        <button type="button" onClick={() => setNeedRefresh(false)}>
          Later
        </button>
      </>
    );
  } else if (offlineReady) {
    content = (
      <>
        <span>Inkpath is ready to use offline.</span>
        <button type="button" onClick={() => setOfflineReady(false)}>
          OK
        </button>
      </>
    );
  }

  // The wrapper always exists, so screen readers announce a message when it appears
  return (
    <div className="app-status" role="status">
      {content && <div className="app-status__message">{content}</div>}
    </div>
  );
}

export default AppStatus;
