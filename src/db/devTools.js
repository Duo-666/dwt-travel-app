import { db } from './db.js';
import * as trips from './trips.js';
import * as stops from './stops.js';

// Development helper only: exposes the database in the browser console as
// `inkpath`, so the data layer can be tested without using the forms, e.g.
//   await inkpath.addTrip({ name: 'Test', startDate: '2026-12-01' })
// main.jsx loads this file only when running `npm run dev`; it is not in the
// production build.
window.inkpath = { db, ...trips, ...stops };
console.info('[Inkpath] Dev tools ready: try `await inkpath.listTrips()` in the console.');
