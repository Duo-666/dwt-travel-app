import { Link } from 'react-router';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Shown for any URL that does not match a route (the "*" route in App.jsx).
function NotFoundPage() {
  useDocumentTitle('Page not found');

  return (
    <div className="not-found">
      <div className="not-found__code">404</div>
      <h1>This path fades into the mist</h1>
      <p className="muted">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn--ghost">
        Back to journeys
      </Link>
    </div>
  );
}

export default NotFoundPage;
