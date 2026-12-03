import { useNavigate, useParams } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import TripForm from '../components/TripForm.jsx';
import NotFoundState from '../components/NotFoundState.jsx';
import InkLoader from '../components/InkLoader.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useGoBack from '../hooks/useGoBack.js';
import { useTrip } from '../hooks/useTrips.js';
import { useStops } from '../hooks/useStops.js';
import { addTrip, updateTrip } from '../db/trips.js';

// One page for both creating and editing a journey:
//   /trips/new          -> no tripId in the URL -> "create" mode
//   /trips/:tripId/edit -> tripId is present    -> "edit" mode
// Both modes use the same <TripForm>; only the save function is different.
function TripFormPage() {
  const { tripId } = useParams();
  return tripId ? <EditTrip tripId={tripId} /> : <NewTrip />;
}

function NewTrip() {
  const navigate = useNavigate();
  const goBack = useGoBack('/');
  useDocumentTitle('Begin a journey');

  async function handleCreate(values) {
    const id = await addTrip(values);
    // "replace" swaps the form out of the browser history, so pressing Back
    // on the new journey goes to the list instead of reopening the form
    navigate(`/trips/${id}`, { replace: true });
  }

  return (
    <>
      <PageHeader title="Begin a journey" subtitle="Every scroll starts with a first stroke." showBack />
      <TripForm onSubmit={handleCreate} onCancel={goBack} submitLabel="Begin journey" />
    </>
  );
}

function EditTrip({ tripId }) {
  const { trip, isLoading, notFound } = useTrip(tripId);
  // The form checks that the new dates still include every saved place
  const { stops, isLoading: stopsLoading } = useStops(tripId);
  // After saving (or cancelling) return to the journey we came from
  const goBack = useGoBack(`/trips/${tripId}`);
  useDocumentTitle('Edit journey');

  if (isLoading || stopsLoading) return <InkLoader />;
  if (notFound) return <NotFoundState />;

  async function handleUpdate(values) {
    await updateTrip(trip.id, values);
    goBack();
  }

  return (
    <>
      <PageHeader title="Edit journey" subtitle={trip.name} showBack backTo={`/trips/${trip.id}`} />
      {/* key makes React build a fresh form if a different journey is opened */}
      <TripForm
        key={trip.id}
        initialValues={trip}
        stops={stops}
        onSubmit={handleUpdate}
        onCancel={goBack}
        submitLabel="Save changes"
      />
    </>
  );
}

export default TripFormPage;
