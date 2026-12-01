import { useLiveQuery } from 'dexie-react-hooks';
import { getStop, listStops } from '../db/stops.js';
import { toId } from '../db/trips.js';

// Live data hooks for places (stops). They work the same way as useTrips.js:
// the component re-renders automatically when the places change in IndexedDB.

// All places of one journey, in date order.
export function useStops(tripIdFromUrl) {
  const tripId = toId(tripIdFromUrl);
  const stops = useLiveQuery(() => (tripId ? listStops(tripId) : []), [tripId]);

  return {
    stops: stops ?? [],
    isLoading: stops === undefined,
  };
}

// One place, using the id from the URL.
export function useStop(idFromUrl) {
  const id = toId(idFromUrl);
  const stop = useLiveQuery(async () => (id ? ((await getStop(id)) ?? null) : null), [id]);

  return {
    stop: stop ?? null,
    isLoading: stop === undefined,
    notFound: stop === null,
  };
}
