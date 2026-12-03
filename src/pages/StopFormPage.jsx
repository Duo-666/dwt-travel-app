import { useState } from 'react';
import { useParams } from 'react-router';
import PageHeader from '../components/PageHeader.jsx';
import StopForm from '../components/StopForm.jsx';
import NotFoundState from '../components/NotFoundState.jsx';
import InkLoader from '../components/InkLoader.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import Icon from '../components/Icon.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import useGoBack from '../hooks/useGoBack.js';
import { useTrip } from '../hooks/useTrips.js';
import { useStop } from '../hooks/useStops.js';
import { addStop, updateStop, deleteStop } from '../db/stops.js';

// Add or edit a place on a journey:
//   /trips/:tripId/stops/new           -> add a new place
//   /trips/:tripId/stops/:stopId/edit  -> edit (or delete) an existing place
function StopFormPage() {
  const { tripId, stopId } = useParams();
  const { trip, isLoading, notFound } = useTrip(tripId);

  if (isLoading) return <InkLoader />;
  if (notFound) return <NotFoundState />;

  return stopId ? <EditStop trip={trip} stopId={stopId} /> : <NewStop trip={trip} />;
}

function NewStop({ trip }) {
  // After saving or cancelling, return to the journey
  const goBack = useGoBack(`/trips/${trip.id}`);
  useDocumentTitle('Add a place');

  async function handleCreate(values) {
    await addStop(trip.id, values);
    goBack();
  }

  return (
    <>
      <PageHeader title="Add a place" subtitle={trip.name} showBack backTo={`/trips/${trip.id}`} />
      <StopForm trip={trip} onSubmit={handleCreate} onCancel={goBack} submitLabel="Add place" />
    </>
  );
}

function EditStop({ trip, stopId }) {
  const { stop, isLoading, notFound } = useStop(stopId);
  const goBack = useGoBack(`/trips/${trip.id}`);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');
  useDocumentTitle('Edit place');

  if (isLoading) return <InkLoader />;

  // The place must exist AND belong to the journey in the URL
  if (notFound || stop.tripId !== trip.id) {
    if (deleting) return <InkLoader label="Washing away the ink…" />;
    return (
      <NotFoundState
        title="Place not found"
        message="This place may have been deleted, or the link is wrong."
        backTo={`/trips/${trip.id}`}
        backLabel="Back to the journey"
      />
    );
  }

  async function handleUpdate(values) {
    await updateStop(stop.id, values);
    goBack();
  }

  async function handleDelete() {
    setDeleting(true);
    setDeleteError('');
    try {
      await deleteStop(stop.id);
      goBack();
    } catch {
      // Nothing was deleted: say so and keep the dialog open to try again
      setDeleting(false);
      setDeleteError('The place could not be deleted. Nothing was changed. Try again.');
    }
  }

  function closeDialog() {
    setConfirmOpen(false);
    setDeleteError('');
  }

  return (
    <>
      <PageHeader
        title="Edit place"
        subtitle={trip.name}
        showBack
        backTo={`/trips/${trip.id}`}
        actions={
          <button
            type="button"
            className="icon-btn icon-btn--danger"
            aria-label="Delete place"
            onClick={() => setConfirmOpen(true)}
          >
            <Icon name="trash" />
          </button>
        }
      />

      <StopForm
        key={stop.id}
        trip={trip}
        initialValues={stop}
        onSubmit={handleUpdate}
        onCancel={goBack}
        submitLabel="Save changes"
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this place?"
        message={`“${stop.title}” and its photos will be removed from this journey. This cannot be undone.`}
        confirmLabel="Delete place"
        busy={deleting}
        error={deleteError}
        onConfirm={handleDelete}
        onCancel={closeDialog}
      />
    </>
  );
}

export default StopFormPage;
