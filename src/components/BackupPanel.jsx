import { useRef, useState } from 'react';
import { exportBackup, importBackup } from '../db/backup.js';
import { todayISO } from '../utils/format.js';

const count = (n) => `${n} ${n === 1 ? 'journey' : 'journeys'}`;

// "Export" and "Import" buttons on the About page.
function BackupPanel() {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Shared by both buttons: shows the busy state, then the result or the error.
  // `task` is an async function that returns the message to show.
  async function run(task) {
    setBusy(true);
    setMessage('');
    setError('');
    try {
      setMessage(await task());
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function handleExport() {
    run(async () => {
      const { file, tripCount } = await exportBackup();
      if (tripCount === 0) return 'There are no journeys to export yet.';
      downloadFile(file, `inkpath-backup-${todayISO()}.json`);
      return `Backup file created with ${count(tripCount)}. Keep it somewhere safe.`;
    });
  }

  function handleImport(event) {
    const file = event.target.files[0];
    event.target.value = ''; // so the same file can be chosen again
    if (!file) return;

    run(async () => {
      const { added, skipped } = await importBackup(file);
      const skippedText = skipped > 0 ? ` ${count(skipped)} already on this device, left unchanged.` : '';
      return `${count(added)} imported.${skippedText}`;
    });
  }

  return (
    <section>
      <h2 className="section-title">Backup</h2>
      <p className="muted">
        Save all journeys and photos in one file, for example to move them to another phone. The file also
        contains your notes and locations, so keep it private. Importing never deletes anything.
      </p>

      <div className="location__actions">
        <button type="button" className="btn btn--ghost btn--small" onClick={handleExport} disabled={busy}>
          Export backup
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--small"
          onClick={() => inputRef.current.click()}
          disabled={busy}
        >
          Import backup
        </button>
      </div>
      <input ref={inputRef} type="file" accept=".json,application/json" hidden onChange={handleImport} />

      <p className="backup-message" role="status">
        {busy ? 'Working…' : message}
      </p>
      {error && (
        <p className="location__error" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

// Browsers save a file when a link with the "download" attribute is clicked,
// so we create such a link for a moment and click it from code
function downloadFile(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  // Free the memory later: some phones are still reading the file at this point
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export default BackupPanel;
