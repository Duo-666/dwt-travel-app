import { Link } from 'react-router';
import Icon from './Icon.jsx';
import PhotoImage from './PhotoImage.jsx';
import { formatTripDay } from '../utils/format.js';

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
              <p className="timeline__day">{formatTripDay(trip.startDate, stop.date)}</p>
            )}
            <StopItem trip={trip} stop={stop} />
          </li>
        );
      })}
    </ol>
  );
}

// One place: title, a short preview of the note, and small markers for
// location and photos. Tapping it opens the place to edit.
// A single photo is shown next to the text, several photos in a row below it.
function StopItem({ trip, stop }) {
  const { photos } = stop;
  const hasLocation = stop.lat !== null && stop.lng !== null;

  return (
    <Link to={`/trips/${trip.id}/stops/${stop.id}/edit`} className="stop-item">
      <div className="stop-item__text">
        <h3 className="stop-item__title">{stop.title}</h3>
        {stop.note && <p className="stop-item__note">{stop.note}</p>}
        {(hasLocation || photos.length > 0) && (
          <p className="stop-item__meta">
            {hasLocation && (
              <span>
                <Icon name="pin" size={14} /> {stop.lat.toFixed(4)}, {stop.lng.toFixed(4)}
              </span>
            )}
            {photos.length > 0 && (
              <span>
                <Icon name="camera" size={14} /> {photos.length === 1 ? '1 photo' : `${photos.length} photos`}
              </span>
            )}
          </p>
        )}
      </div>
      {photos.length > 0 && (
        <div className={photos.length > 1 ? 'stop-item__photos stop-item__photos--row' : 'stop-item__photos'}>
          {photos.map((photo) => (
            <PhotoImage key={photo.id} blob={photo.blob} alt="" className="stop-item__thumb" />
          ))}
        </div>
      )}
    </Link>
  );
}

export default StopList;
