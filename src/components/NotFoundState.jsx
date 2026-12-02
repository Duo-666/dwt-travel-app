import { Link } from 'react-router';
import EmptyState from './EmptyState.jsx';

// Shown when a URL points to a journey or place that does not exist
// (for example it was deleted, or the id was typed by hand).
function NotFoundState({
  title = 'Journey not found',
  message = 'This journey may have been deleted, or the link is wrong.',
  backTo = '/',
  backLabel = 'Back to journeys',
}) {
  return (
    <EmptyState
      quote="“The path fades into the mist.”"
      title={title}
      message={message}
      action={
        <Link to={backTo} className="btn btn--ghost">
          {backLabel}
        </Link>
      }
    />
  );
}

export default NotFoundState;
