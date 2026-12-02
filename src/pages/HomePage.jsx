import { Link } from 'react-router';
import InkHero from '../components/InkHero.jsx';
import EmptyState from '../components/EmptyState.jsx';
import InkLoader from '../components/InkLoader.jsx';
import InstallCard from '../components/InstallCard.jsx';
import TripCard from '../components/TripCard.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useTrips } from '../hooks/useTrips.js';
import { toChineseNumber } from '../utils/chinese.js';

// Home page: lists every saved journey.
// The data comes from IndexedDB through the useTrips hook, so the list
// updates by itself whenever a journey is added, changed or deleted.
function HomePage() {
  useDocumentTitle('Journeys');
  const { trips, isLoading } = useTrips();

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

  // 3. The saved journeys as cards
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

      <ul className="trip-list">
        {trips.map((trip, index) => (
          // "key" lets React keep track of each card when the list changes
          <li key={trip.id}>
            <TripCard trip={trip} isLatest={index === 0} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default HomePage;
