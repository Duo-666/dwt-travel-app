import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import { requestPersistentStorage } from './db/db.js';
// Loaded here so it is already listening when the browser offers to install the app
import './hooks/useInstallPrompt.js';

// Serif display font, bundled with the app (Latin characters only) so it works offline
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/cormorant-garamond/latin-500-italic.css';
import './index.css';

// Ask the browser not to clear our saved journeys when storage runs low
requestPersistentStorage();

// In development only, expose the database in the console for testing
if (import.meta.env.DEV) {
  import('./db/devTools.js');
}

// BrowserRouter keeps the UI in sync with the address bar,
// so every page has its own real URL (e.g. /trips/3) and the back button works.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
