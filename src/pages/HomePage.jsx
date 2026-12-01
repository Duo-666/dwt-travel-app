import { Link } from 'react-router';
import InkHero from '../components/InkHero.jsx';
import EmptyState from '../components/EmptyState.jsx';
import InkLoader from '../components/InkLoader.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useTrips } from '../hooks/useTrips.js';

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
      </>
    );
  }

  // 3. The saved journeys (a simple list for now; styled cards come in step 3)
  return (
    <>
      <PageHeader
        title="Your journeys"
        subtitle={`${trips.length} ${trips.length === 1 ? 'journey' : 'journeys'} recorded`}
      />
      <ul className="simple-list">
        {trips.map((trip) => (
          // "key" lets React keep track of each item when the list changes
          <li key={trip.id}>
            <Link to={`/trips/${trip.id}`} className="card simple-list__item">
              <strong>{trip.name}</strong>
              <span className="muted">
                {trip.destination || 'No destination'} · {trip.startDate || 'No date'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default HomePage;
