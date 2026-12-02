// Distance helpers for the route of a journey. Plain functions, no React.

const EARTH_RADIUS_KM = 6371;
const toRadians = (degrees) => (degrees * Math.PI) / 180;

// A place has a location only if both coordinates were saved
export function hasLocation(stop) {
  return stop.lat != null && stop.lng != null;
}

// Straight-line distance in km between two points on the globe (haversine formula).
// The Earth is round, so we cannot simply use Pythagoras on latitude and longitude:
// one degree of longitude is 111 km at the equator but 0 km at the poles.
export function distanceKm(a, b) {
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) * Math.sin(dLng / 2) ** 2;
  // Math.min guards against rounding errors pushing the value just above 1
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

// Adds up the distance from each place to the next one, in the given order.
// Places without a location are skipped.
export function routeDistanceKm(stops) {
  const points = stops.filter(hasLocation);
  let total = 0;
  for (let i = 1; i < points.length; i += 1) {
    total += distanceKm(points[i - 1], points[i]);
  }
  return total;
}

// 0.84 -> '840 m', 12.34 -> '12.3 km', 1234.5 -> '1,235 km'
export function formatKm(km) {
  const metres = Math.round(km * 1000);
  if (metres < 1000) return `${metres} m`;
  const rounded = km < 100 ? Math.round(km * 10) / 10 : Math.round(km);
  return `${rounded.toLocaleString('en-GB')} km`;
}
