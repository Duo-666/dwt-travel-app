// Small inline SVG icon set, so the app needs no icon library or network request.
// Every icon is drawn on a 24x24 grid with round "brush-like" stroke ends.
const PATHS = {
  back: <path d="M15 5l-7 7 7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  journeys: (
    <>
      {/* An open scroll / journal */}
      <path d="M4 5.5C4 4.7 4.7 4 5.5 4H18v14H5.5A1.5 1.5 0 0 0 4 19.5z" />
      <path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20V6" />
      <path d="M8 8h6M8 11.5h4" />
    </>
  ),
  about: (
    <>
      {/* A mountain under the moon */}
      <path d="M3 19l6-9 4 5 2.5-3L21 19z" />
      <circle cx="17" cy="6" r="2" />
    </>
  ),
};

function Icon({ name, size = 24, title }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      {PATHS[name]}
    </svg>
  );
}

export default Icon;
