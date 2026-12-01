// Small inline SVG icon set, so the app needs no icon library or network request.
// Icons are drawn on a 24x24 grid with round ends, and the #ink-rough-sm filter
// makes their lines slightly uneven, as if drawn with a brush.
const PATHS = {
  back: <path d="M15 5l-7 7 7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  journeys: (
    <>
      {/* A bound journal */}
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
      <path d="M5 17a3 3 0 0 1 3-3h11" />
      <path d="M9 7.5h6M9 10.5h4" />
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
      filter="url(#ink-rough-sm)"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      {PATHS[name]}
    </svg>
  );
}

export default Icon;
