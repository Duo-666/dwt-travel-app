import { useParams } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';

// One page for both creating and editing a journey:
//   /trips/new          -> no tripId in the URL -> "create" mode
//   /trips/:tripId/edit -> tripId is present    -> "edit" mode
// Reusing one component keeps the form fields and validation in a single place.
function TripFormPage() {
  const { tripId } = useParams();
  const isEditing = Boolean(tripId);
  const title = isEditing ? 'Edit journey' : 'Begin a journey';

  useDocumentTitle(title);

  return (
    <>
      <PageHeader
        title={title}
        subtitle={isEditing ? `Journey #${tripId}` : 'Every scroll starts with a first stroke.'}
        showBack
      />

      <div className="placeholder-box">
        <p>The journey form comes in step 3:</p>
        <p className="muted">Name · Destination · Start and end dates · Description · Cover photo</p>
      </div>
    </>
  );
}

export default TripFormPage;
