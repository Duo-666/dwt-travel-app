import { lazy, Suspense, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import InkLoader from '../components/InkLoader.jsx';
import NotFoundState from '../components/NotFoundState.jsx';
import TripCover from '../components/TripCover.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import ShareTrip from '../components/ShareTrip.jsx';
import StopList from '../components/StopList.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import { useTrip } from '../hooks/useTrips.js';
import { useStops } from '../hooks/useStops.js';
import { deleteTrip } from '../db/trips.js';
import { formatDateRange } from '../utils/format.js';
import { formatKm, hasLocation } from '../utils/geo.js';
import { getTripStats } from '../utils/stats.js';

// Leaflet is a large library, so the map is downloaded only when it is first needed
const RouteMap = lazy(() => import('../components/RouteMap.jsx'));

// Detail page for one journey, opened at /trips/:tripId.
// useParams() reads the ":tripId" part of the URL, and useTrip() loads that
// journey from IndexedDB. Because it is a live query, the page updates by itself
// right after the journey is edited.
function TripDetailPage() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { trip, isLoading, notFound } = useTrip(tripId);
  const { stops } = useStops(tripId);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  useDocumentTitle(trip?.name ?? 'Journey');

  if (isLoading) return <InkLoader />;
  // While deleting, the live query sees the journey vanish; keep the page calm until we leave
  if (notFound) return deleting ? <InkLoader label="Washing away the ink…" /> : <NotFoundState />;

  const dates = formatDateRange(trip.startDate, trip.endDate);
  const placePhotoCount = stops.reduce((total, stop) => total + stop.photos.length, 0);
  const stats = getTripStats(trip, stops, placePhotoCount);
  const locatedStops = stops.filter(hasLocation);
  const placesText = stops.length === 1 ? '1 place' : `${stops.length} places`;

  async function handleDelete() {
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteTrip(trip.id);
      // replace: the deleted journey's page is removed from history,
      // so Back cannot lead to a page that no longer exists
      navigate('/', { replace: true });
    } catch {
      // Nothing was deleted (the transaction rolled back): say so and keep the dialog open to try again
      setDeleting(false);
      setDeleteError('The journey could not be deleted. Nothing was changed. Try again.');
    }
  }

  function closeDialog() {
    setConfirmOpen(false);
    setDeleteError('');
  }

  return (
    <>
      <PageHeader
        title={trip.name}
        subtitle={[trip.destination, dates].filter(Boolean).join(' · ')}
        showBack
        actions={
          <>
            <Link to={`/trips/${trip.id}/edit`} className="icon-btn" aria-label="Edit journey">
              <Icon name="edit" />
            </Link>
            <button
              type="button"
              className="icon-btn icon-btn--danger"
              aria-label="Delete journey"
              onClick={() => setConfirmOpen(true)}
            >
              <Icon name="trash" />
            </button>
          </>
        }
      />

      <div className="detail-cover">
        <TripCover trip={trip} />
      </div>

      {trip.description && <p className="trip-description">{trip.description}</p>}

      {/* Distance is a straight line from place to place, not the road distance */}
      <dl className="stats">
        <div className="stats__item">
          <dt>Places</dt>
          <dd>{stats.stopCount}</dd>
        </div>
        <div className="stats__item">
          <dt>Photos</dt>
          <dd>{stats.photoCount}</dd>
        </div>
        <div className="stats__item">
          <dt>Distance</dt>
          <dd>{stats.distanceKm === null ? '–' : formatKm(stats.distanceKm)}</dd>
        </div>
      </dl>

      <ShareTrip trip={trip} stops={stops} photoCount={stats.photoCount} />

      <h2 className="section-title">Map</h2>
      {locatedStops.length > 0 ? (
        // Suspense shows the loader while the map code is being downloaded
        <Suspense fallback={<InkLoader label="Unrolling the map…" />}>
          <RouteMap trip={trip} stops={locatedStops} />
        </Suspense>
      ) : (
        <div className="placeholder-box">
          Add a place with a location, and your route will be drawn here.
        </div>
      )}

      <div className="section-title section-title--with-action">
        <h2>Places</h2>
        {stops.length > 0 && (
          <Link to={`/trips/${trip.id}/stops/new`} className="btn btn--small btn--ghost">
            <Icon name="plus" size={16} />
            Add
          </Link>
        )}
      </div>

      {stops.length === 0 ? (
        <EmptyState
          quote="“A journey of a thousand miles begins with a single step.” — Laozi"
          title="No places yet"
          message="Add the first place you visited on this journey, with a note, photo and location."
          action={
            <Link to={`/trips/${trip.id}/stops/new`} className="btn btn--primary">
              <Icon name="pin" size={18} />
              Add a place
            </Link>
          }
        />
      ) : (
        <StopList trip={trip} stops={stops} />
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this journey?"
        message={`“${trip.name}” and its ${placesText} will be removed from this device. This cannot be undone.`}
        confirmLabel="Delete journey"
        busy={deleting}
        error={deleteError}
        onConfirm={handleDelete}
        onCancel={closeDialog}
      />
    </>
  );
}

export default TripDetailPage;
