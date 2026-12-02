import Icon from './Icon.jsx';
import useShare from '../hooks/useShare.js';
import { buildShareFiles, buildShareText, MAX_SHARED_PHOTOS } from '../utils/share.js';

// "Share journey" button on the journey page.
//   photoCount - all photos of the journey, to say so when not all of them fit
function ShareTrip({ trip, stops, photoCount }) {
  const { share, isSharing, message } = useShare();

  function handleClick() {
    share({
      title: trip.name,
      text: buildShareText(trip, stops),
      files: buildShareFiles(trip, stops),
    });
  }

  return (
    <div className="share-trip">
      <button type="button" className="btn btn--ghost" onClick={handleClick} disabled={isSharing}>
        <Icon name="share" size={18} />
        Share journey
      </button>
      <p className="share-trip__note">
        Your notes and exact locations are not included.
        {photoCount > MAX_SHARED_PHOTOS && ` Only the first ${MAX_SHARED_PHOTOS} photos are sent.`}
      </p>
      <p className="share-trip__message" role="status">
        {message}
      </p>
    </div>
  );
}

export default ShareTrip;
