import { hasLocation, routeDistanceKm } from './geo.js';

// Summary numbers of one journey, used by both the detail page and the home cards
// so the two can never disagree. `stops` must already be in travel order.
//   placePhotoCount - number of photos of all places together
export function getTripStats(trip, stops, placePhotoCount) {
  return {
    stopCount: stops.length,
    // the cover photo counts as a photo too
    photoCount: placePhotoCount + (trip.coverPhoto ? 1 : 0),
    distanceKm: getDistanceKm(stops),
  };
}

// A distance needs at least two places with a location; null means "not known yet"
export function getDistanceKm(stops) {
  return stops.filter(hasLocation).length >= 2 ? routeDistanceKm(stops) : null;
}
