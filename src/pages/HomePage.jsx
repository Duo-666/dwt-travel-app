import { Link } from 'react-router';
import InkHero from '../components/InkHero.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Home page: will list all saved journeys. Until the database is added (steps 2-3)
// it shows the welcome painting and empty state that new users see on first launch.
function HomePage() {
  useDocumentTitle('Journeys');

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

export default HomePage;
