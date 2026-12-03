import { useEffect, useRef } from 'react';

// A confirmation pop-up built on the browser's native <dialog> element.
// showModal() gives us for free: a dimmed backdrop, keyboard focus kept inside
// the dialog, and the Escape key to close it, all accessible to screen readers.
//   open      - whether the dialog is shown (controlled by the parent's state)
//   busy      - true while the action is running (buttons are disabled)
//   error     - message to show when the action failed; the dialog stays open to try again
//   onConfirm - runs when the user presses the confirm button
//   onCancel  - runs when the user cancels, presses Escape or taps outside
function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  busy = false,
  error = '',
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null);

  // Keep the real <dialog> in sync with the "open" prop
  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Escape key: stop the browser closing the dialog itself, let the parent decide
  function handleCancelEvent(event) {
    event.preventDefault();
    if (!busy) onCancel();
  }

  // A click on the backdrop lands on the <dialog> element itself
  function handleClick(event) {
    if (event.target === dialogRef.current && !busy) onCancel();
  }

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-message"
      onCancel={handleCancelEvent}
      onClick={handleClick}
    >
      <div className="confirm-dialog__body">
        <h2 id="confirm-dialog-title">{title}</h2>
        <p id="confirm-dialog-message">{message}</p>
        {error && (
          <p className="confirm-dialog__error" role="alert">
            {error}
          </p>
        )}
        <div className="confirm-dialog__actions">
          {/* autoFocus puts focus on the safe choice, so pressing Enter does not delete */}
          <button type="button" className="btn btn--ghost" onClick={onCancel} disabled={busy} autoFocus>
            {cancelLabel}
          </button>
          <button type="button" className="btn btn--danger" onClick={onConfirm} disabled={busy}>
            {busy ? 'Deleting…' : confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
