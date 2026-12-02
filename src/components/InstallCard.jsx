import { useState } from 'react';
import InkSeal from './InkSeal.jsx';
import useInstallPrompt from '../hooks/useInstallPrompt.js';

const DISMISSED_KEY = 'inkpath-install-dismissed';

// localStorage can be blocked (e.g. in private mode), so every access is guarded
function wasDismissed() {
  try {
    return localStorage.getItem(DISMISSED_KEY) === '1';
  } catch {
    return false;
  }
}

// Invites the user to install the app. Shows nothing if it is already installed
// or this browser cannot install it.
//   dismissible - adds a "Not now" button that hides the card for good
function InstallCard({ dismissible = false }) {
  const { mode, install } = useInstallPrompt();
  const [dismissed, setDismissed] = useState(() => dismissible && wasDismissed());

  if (dismissed || mode === 'installed' || mode === 'unavailable') return null;

  function dismiss() {
    setDismissed(true);
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // Not saved: the card simply appears again next time
    }
  }

  return (
    <section className="install-card" aria-label="Install Inkpath">
      <InkSeal size={44} label="" />
      <div>
        <h2>Install Inkpath</h2>
        <p>
          {mode === 'ios'
            ? 'In Safari, tap the Share button, then “Add to Home Screen”.'
            : 'Keep your journal on your home screen. It opens even without internet.'}
        </p>
        <div className="install-card__actions">
          {mode === 'ready' && (
            <button type="button" className="btn btn--primary btn--small" onClick={install}>
              Install
            </button>
          )}
          {dismissible && (
            <button type="button" className="btn btn--ghost btn--small" onClick={dismiss}>
              Not now
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default InstallCard;
