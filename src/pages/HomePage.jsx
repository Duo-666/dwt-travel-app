import { Link } from 'react-router';
import InkHero from '../components/InkHero.jsx';
import EmptyState from '../components/EmptyState.jsx';
import InkLoader from '../components/InkLoader.jsx';
import InstallCard from '../components/InstallCard.jsx';
import TripCard from '../components/TripCard.jsx';
import TripToolbar from '../components/TripToolbar.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useStoredState from '../hooks/useStoredState.js';
import { useTrips } from '../hooks/useTrips.js';
import { toChineseNumber } from '../utils/chinese.js';
import { searchTrips, sortTrips } from '../utils/tripList.js';

// Home page: lists every saved journey.
// The data comes from IndexedDB through the useTrips hook, so the list
// updates by itself whenever a journey is added, changed or deleted.
function HomePage() {
  useDocumentTitle('Journeys');
  const { trips, isLoading } = useTrips();
  // The search is kept while the app is open, so coming back from a journey
  // shows the same results. The sort order is a preference and is kept for good.
  const [searchText, setSearchText] = useStoredState('inkpath-search', '', 'sessionStorage');
  const [sortBy, setSortBy] = useStoredState('inkpath-sort', 'newest');

  // 1. Still reading from the database
  if (isLoading) {
    return <InkLoader />;
  }

  // 2. Nothing saved yet: show the welcome painting
  if (trips.length === 0) {
    return (
      <>
        <InkHero />
        <EmptyState
          quote="“Walk to where the water ends, sit and watch the clouds rise.” — Wang Wei"
          title="Your scroll is still blank"
          message="Begin your first journey and let every place, photo and moment become a stroke of ink."
          action={
            <Link to="/trips/new" className="btn btn--primary">
              <Icon name="plus" size={18} />
              Begin a journey
            </Link>
          }
        />
        <InstallCard dismissible />
      </>
    );
  }

  // 3. The saved journeys as cards. The visible list is worked out from the data on
  // every render, not stored in state, so it can never be out of date.
  // With a single journey there is nothing to search or sort.
  const hasToolbar = trips.length > 1;
  const visibleTrips = hasToolbar ? sortTrips(searchTrips(trips, searchText), sortBy) : trips;
  const latestId = trips[0].id; // useTrips returns the newest journey first
  const isSearching = hasToolbar && searchText.trim() !== '';

  return (
    <>
      <div className="home-title">
        <h1>Your journeys</h1>
        {/* "行记 · 三卷": "travel journal · three scrolls" */}
        <span className="home-title__cn brush" lang="zh-Hans" aria-hidden="true">
          行记 · {toChineseNumber(trips.length)}卷
        </span>
      </div>
      <p className="visually-hidden">
        {trips.length} {trips.length === 1 ? 'journey' : 'journeys'} recorded
      </p>

      <InstallCard dismissible />

      {hasToolbar && (
        <TripToolbar
          searchText={searchText}
          onSearchChange={setSearchText}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      )}
      {/* role="status": screen readers announce the number of results while typing */}
      <p className="trip-results" role="status">
        {isSearching && `Showing ${visibleTrips.length} of ${trips.length} journeys`}
      </p>

      {visibleTrips.length === 0 ? (
        <EmptyState
          title="No ink on this path"
          message="No journey or place matches your search."
          action={
            <button type="button" className="btn btn--ghost" onClick={() => setSearchText('')}>
              Clear search
            </button>
          }
        />
      ) : (
        <ul className="trip-list">
          {visibleTrips.map((trip) => (
            // "key" lets React keep track of each card when the list changes
            <li key={trip.id}>
              <TripCard trip={trip} isLatest={trip.id === latestId} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default HomePage;
