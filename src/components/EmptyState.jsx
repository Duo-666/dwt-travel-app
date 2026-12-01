// Friendly message shown when a list has nothing in it yet.
// Every part is optional and passed in by the parent page, so the same component
// can be reused for "no journeys" now and "no places" later:
//   art    - an illustration shown on top
//   quote  - a short line of poetry above the title
//   action - usually a button or link
function EmptyState({ art, quote, title, message, action }) {
  return (
    <div className="empty-state">
      {art}
      {quote && <p className="empty-state__quote">{quote}</p>}
      <h2>{title}</h2>
      <p>{message}</p>
      {action}
    </div>
  );
}

export default EmptyState;
