import InkMountains from './InkMountains.jsx';

// Friendly message shown when a list has nothing in it yet.
// "action" is any element (usually a button or link) passed in by the parent page.
function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state">
      <InkMountains className="empty-state__art" />
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </div>
  );
}

export default EmptyState;
