import { hasLocation, routeDistanceKm } from './geo.js';

// Summary numbers of one journey, used by both the detail page and the home cards
// so the two can never disagree. `stops` must already be in travel order.
export function getTripStats(trip, stops) {
  return {
    stopCount: stops.length,
    // the cover photo counts as a photo too
    photoCount: stops.filter((stop) => stop.photo).length + (trip.coverPhoto ? 1 : 0),
    // A distance needs at least two places with a location; null means "not known yet"
    distanceKm: stops.filter(hasLocation).length >= 2 ? routeDistanceKm(stops) : null,
  };
}
