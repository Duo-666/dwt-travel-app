import { Link } from 'react-router';
import Icon from './Icon.jsx';
import useObjectUrl from '../hooks/useObjectUrl.js';
import { dayOfTrip, formatShortDate } from '../utils/format.js';

// The places of a journey shown as a vertical timeline, like ink dots
// along a brush stroke. Places are already sorted by date (see listStops).
function StopList({ trip, stops }) {
  return (
    <ol className="timeline">
      {stops.map((stop, index) => {
        // Show the day label only on the first place of each day
        const isNewDay = index === 0 || stops[index - 1].date !== stop.date;
        return (
          <li key={stop.id} className="timeline__item">
            {isNewDay && (
              <p className="timeline__day">
                Day {dayOfTrip(trip.startDate, stop.date)} · {formatShortDate(stop.date)}
              </p>
            )}
            <StopItem trip={trip} stop={stop} />
          </li>
        );
      })}
    </ol>
  );
}

// One place: title, a short preview of the note, and small markers for
// location and photo. Tapping it opens the place to edit.
function StopItem({ trip, stop }) {
  const photoUrl = useObjectUrl(stop.photo);
  const hasLocation = stop.lat !== null && stop.lng !== null;

  return (
    <Link to={`/trips/${trip.id}/stops/${stop.id}/edit`} className="stop-item">
      <div className="stop-item__text">
        <h3 className="stop-item__title">{stop.title}</h3>
        {stop.note && <p className="stop-item__note">{stop.note}</p>}
        {(hasLocation || stop.photo) && (
          <p className="stop-item__meta">
            {hasLocation && (
              <span>
                <Icon name="pin" size={14} /> {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
              </span>
            )}
            {stop.photo && (
              <span>
                <Icon name="camera" size={14} /> Photo
              </span>
            )}
          </p>
        )}
      </div>
      {photoUrl && <img src={photoUrl} alt="" className="stop-item__thumb" />}
    </Link>
  );
}

export default StopList;
