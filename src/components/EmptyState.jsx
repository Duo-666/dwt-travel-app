// Friendly message shown when a list has nothing in it yet.
// Every part is optional and passed in by the parent page, so the same component
// is reused for "no journeys", "no places" and "no search results":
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
