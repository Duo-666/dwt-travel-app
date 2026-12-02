// Small inline SVG icon set, so the app needs no icon library or network request.
// Icons are drawn on a 24x24 grid with round ends, and the #ink-rough-sm filter
// makes their lines slightly uneven, as if drawn with a brush.
const PATHS = {
  back: <path d="M15 5l-7 7 7 7" />,
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5.5 5.5" />
    </>
  ),
  share: (
    <>
      {/* An arrow leaving a tray */}
      <path d="M12 15V4M8 7.5L12 3.5l4 4" />
      <path d="M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12" />
    </>
  ),
  edit: (
    <>
      {/* A brush */}
      <path d="M4 20c2.5 0 4-1 4.5-3l9-9a2.1 2.1 0 0 0-3-3l-9 9C3.5 14.5 4 17 4 20z" />
      <path d="M13 6.5l4.5 4.5" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M10 11v6M14 11v6" />
      <path d="M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12" />
      <path d="M9 7V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V7" />
    </>
  ),
  camera: (
    <>
      <path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  locate: (
    <>
      {/* Crosshair: "find my position" */}
      <circle cx="12" cy="12" r="6.5" />
      <circle cx="12" cy="12" r="1.8" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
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
