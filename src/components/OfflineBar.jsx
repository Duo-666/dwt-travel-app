import useOnlineStatus from '../hooks/useOnlineStatus.js';

// A thin strip under the header while the device has no connection.
// It is part of the page flow, so it never covers content or buttons.
// The wrapper always exists, so screen readers announce the text when it appears.
function OfflineBar() {
  const online = useOnlineStatus();

  return <div role="status">{!online && <p className="offline-bar">You are offline. Your journal still works.</p>}</div>;
}

export default OfflineBar;
