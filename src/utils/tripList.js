// Searching and sorting the journey list. These are pure functions: they only use
// their arguments and never change the original array, so they are easy to test
// and safe to call while React is rendering.

// The choices in the "Sort" menu. `value` is what gets remembered.
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'places', label: 'Most places' },
];

// Each function compares two journeys: a negative result puts `a` first.
// Dates are 'YYYY-MM-DD' text, so alphabetical order is also date order.
const COMPARE = {
  newest: (a, b) => b.startDate.localeCompare(a.startDate),
  oldest: (a, b) => a.startDate.localeCompare(b.startDate),
  name: (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }),
  places: (a, b) => b.stopCount - a.stopCount,
};

export function sortTrips(trips, sortBy) {
  // [...trips] makes a copy, because sort() changes the array it is called on
  return [...trips].sort(COMPARE[sortBy] ?? COMPARE.newest);
}

// Lower case and without accents, so "malaga" also finds "Málaga"
function simplify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

// Keeps the journeys that contain every word of the search text in their name,
// destination, description or the names of their places.
export function searchTrips(trips, searchText) {
  const words = simplify(searchText).split(/\s+/).filter(Boolean);
  if (words.length === 0) return trips;

  return trips.filter((trip) => {
    const text = simplify([trip.name, trip.destination, trip.description, ...trip.stopTitles].join(' '));
    return words.every((word) => text.includes(word));
  });
}
