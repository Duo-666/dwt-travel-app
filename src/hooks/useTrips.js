import { useLiveQuery } from 'dexie-react-hooks';
import { getTrip, listTripSummaries, toId } from '../db/trips.js';

// Custom hooks that give components live data from IndexedDB.
//
// useLiveQuery runs the query, returns its result, and re-runs it automatically
// whenever the data it read changes in the database. So after a journey is added,
// edited or deleted anywhere in the app, every component using these hooks
// re-renders with fresh data: no manual refresh, no global state library.
//
// While the first query is still running, useLiveQuery returns undefined.
// We use that to tell "still loading" apart from "loaded".

// All journeys, newest first, each with stopCount, photoCount, distanceKm and stopTitles.
export function useTrips() {
  const trips = useLiveQuery(() => listTripSummaries(), []);

  return {
    trips: trips ?? [],
    isLoading: trips === undefined,
  };
}

// One journey, using the id from the URL (a string like "3").
// The query returns null (not undefined) when no journey has this id,
// so the page can show "not found" instead of loading forever.
export function useTrip(idFromUrl) {
  const id = toId(idFromUrl);
  const trip = useLiveQuery(async () => (id ? ((await getTrip(id)) ?? null) : null), [id]);

  return {
    trip: trip ?? null,
    isLoading: trip === undefined,
    notFound: trip === null,
  };
}
