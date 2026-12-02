import { useSyncExternalStore } from 'react';

// Custom hook for the "install app" button.
//
// Chrome and Edge fire "beforeinstallprompt" once, often before React has rendered
// anything. So the listeners are registered as soon as this file is loaded, and the
// event is kept here, outside of React. useSyncExternalStore then lets components
// read that outside value and re-render when it changes.
let installEvent = null;
let installed = false;
const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault(); // hide the browser's own banner; we show our own button
  installEvent = event;
  notify();
});

window.addEventListener('appinstalled', () => {
  installEvent = null;
  installed = true;
  notify();
});

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Is the app already running as an installed app?
function isStandalone() {
  // navigator.standalone is Safari's own way of saying it
  return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
}

// iPhones and iPads have no install event; the user has to use the Share menu.
// (New iPads say they are a Mac, but a Mac has no touch screen.)
function isIOS() {
  return (
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  );
}

function getMode() {
  if (installed || isStandalone()) return 'installed';
  if (installEvent) return 'ready'; // we can open the install dialog
  if (isIOS()) return 'ios'; // show instructions instead
  return 'unavailable';
}

// Opens the browser's install dialog. The event can only be used once.
async function install() {
  if (!installEvent) return;
  const event = installEvent;
  installEvent = null;
  await event.prompt();
  await event.userChoice;
  notify();
}

function useInstallPrompt() {
  const mode = useSyncExternalStore(subscribe, getMode);
  return { mode, install };
}

export default useInstallPrompt;
