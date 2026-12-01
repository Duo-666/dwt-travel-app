import { Link, useParams } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// Detail page for one journey, opened at /trips/:tripId.
// useParams() reads the ":tripId" part of the URL, e.g. "3" for /trips/3.
// The real journey data is loaded from IndexedDB in step 3; this is the page layout.
function TripDetailPage() {
  const { tripId } = useParams();
  useDocumentTitle('Journey');

  return (
    <>
      <PageHeader
        title="Journey"
        subtitle={`Journey #${tripId}`}
        showBack
        actions={
          <Link to={`/trips/${tripId}/edit`} className="icon-btn" aria-label="Edit journey">
            <Icon name="edit" />
          </Link>
        }
      />

      {/* Cover photo area */}
      <div className="cover-placeholder" aria-hidden="true">
        <span className="brush">游</span>
      </div>

      {/* Summary numbers (filled in step 7) */}
      <dl className="stats">
        <div className="stats__item">
          <dt>Places</dt>
          <dd>–</dd>
        </div>
        <div className="stats__item">
          <dt>Photos</dt>
          <dd>–</dd>
        </div>
        <div className="stats__item">
          <dt>Distance</dt>
          <dd>–</dd>
        </div>
      </dl>

      <h2 className="section-title">Map</h2>
      <div className="placeholder-box">The route of this journey will be drawn on a map here.</div>

      <h2 className="section-title">Places</h2>
      <EmptyState
        quote="“A journey of a thousand miles begins with a single step.” — Laozi"
        title="No places yet"
        message="Add the first place you visited on this journey, with a note, photo and location."
        action={
          <button type="button" className="btn btn--ghost" disabled title="Available in step 4">
            <Icon name="pin" size={18} />
            Add a place
          </button>
        }
      />
    </>
  );
}

export default TripDetailPage;
