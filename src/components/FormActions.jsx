// The bottom of every form: an error message if saving failed, then Cancel and Save.
//   busy - something is still being prepared (e.g. a photo), so Save has to wait
function FormActions({ saving, busy = false, saveError, submitLabel, onCancel }) {
  return (
    <>
      {saveError && (
        <p className="form__save-error" role="alert">
          {saveError}
        </p>
      )}

      <div className="form__actions">
        <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary" disabled={saving || busy}>
          {saving ? 'Saving…' : submitLabel}
        </button>
      </div>
    </>
  );
}

export default FormActions;
