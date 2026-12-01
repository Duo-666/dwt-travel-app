import { Link } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Home page: will list all saved journeys. Until the database is added (step 2-3)
// it shows the empty state that new users will see the first time they open the app.
function HomePage() {
  useDocumentTitle('Journeys');

  return (
    <>
      <PageHeader title="Your journeys" subtitle="Every road leaves a trace of ink." />
      <EmptyState
        title="No journeys yet"
        message="Start your first journey and record the places, photos and moments along the way."
        action={
          <Link to="/trips/new" className="btn btn--primary">
            <Icon name="plus" size={20} />
            New journey
          </Link>
        }
      />
    </>
  );
}

export default HomePage;
