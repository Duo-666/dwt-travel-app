import { Link } from 'react-router';
import EmptyState from './EmptyState.jsx';

// Shown when the URL points to a journey that does not exist
// (for example it was deleted, or the id was typed by hand).
function TripNotFound() {
  return (
    <EmptyState
      quote="“The path fades into the mist.”"
      title="Journey not found"
      message="This journey may have been deleted, or the link is wrong."
      action={
        <Link to="/" className="btn btn--ghost">
          Back to journeys
        </Link>
      }
    />
  );
}

export default TripNotFound;
