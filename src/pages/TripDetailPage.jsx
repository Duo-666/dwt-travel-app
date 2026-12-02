import { Link, useParams } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import InkLoader from '../components/InkLoader.jsx';
import TripNotFound from '../components/TripNotFound.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useTrip } from '../hooks/useTrips.js';
import { formatDateRange } from '../utils/format.js';

// Detail page for one journey, opened at /trips/:tripId.
// useParams() reads the ":tripId" part of the URL, and useTrip() loads that
// journey from IndexedDB. Because it is a live query, the page updates by itself
// right after the journey is edited.
function TripDetailPage() {
  const { tripId } = useParams();
  const { trip, isLoading, notFound } = useTrip(tripId);
  useDocumentTitle(trip?.name ?? 'Journey');

  if (isLoading) return <InkLoader />;
  if (notFound) return <TripNotFound />;

  const dates = formatDateRange(trip.startDate, trip.endDate);

  return (
    <>
      <PageHeader
        title={trip.name}
        subtitle={[trip.destination, dates].filter(Boolean).join(' · ')}
        showBack
        actions={
          <Link to={`/trips/${trip.id}/edit`} className="icon-btn" aria-label="Edit journey">
            <Icon name="edit" />
          </Link>
        }
      />

      {/* Cover photo area (photos are added in step 6) */}
      <div className="cover-placeholder" aria-hidden="true">
        <span className="brush">游</span>
      </div>

      {trip.description && <p className="trip-description">{trip.description}</p>}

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
