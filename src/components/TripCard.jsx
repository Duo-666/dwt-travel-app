import { Link } from 'react-router';
import TripCover from './TripCover.jsx';
import InkSeal from './InkSeal.jsx';
import { formatDateRange } from '../utils/format.js';
import { formatKm } from '../utils/geo.js';

// One journey in the home page list. The whole card is a link to the journey.
//   isLatest - the most recent journey gets a small seal stamp on its cover
function TripCard({ trip, isLatest = false }) {
  const dates = formatDateRange(trip.startDate, trip.endDate);

  return (
    <Link to={`/trips/${trip.id}`} className="trip-card">
      <div className="trip-card__cover">
        <TripCover trip={trip} />
        {isLatest && (
          <span className="trip-card__stamp">
            <InkSeal size={30} label="" />
          </span>
        )}
      </div>

      <div className="trip-card__body">
        <h2 className="trip-card__title">{trip.name}</h2>
        <p className="trip-card__where">
          <span className="trip-card__dot" aria-hidden="true" />
          {[trip.destination, dates].filter(Boolean).join(' · ')}
        </p>
        <p className="trip-card__stats">
          <span>
            <b>{trip.stopCount}</b> {trip.stopCount === 1 ? 'place' : 'places'}
          </span>
          <span>
            <b>{trip.photoCount}</b> {trip.photoCount === 1 ? 'photo' : 'photos'}
          </span>
          {trip.distanceKm !== null && (
            <span>
              <b>{formatKm(trip.distanceKm)}</b>
            </span>
          )}
        </p>
      </div>
    </Link>
  );
}

export default TripCard;
