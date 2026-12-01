// Loading indicator: a brush circle (ensō, 圆相) that turns while data loads.
// role="status" makes screen readers announce the label.
function InkLoader({ label = 'Grinding ink…' }) {
  return (
    <div className="ink-loader" role="status">
      <svg className="ink-loader__circle" width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M24 5 A19 19 0 1 1 9.5 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          filter="url(#ink-rough-sm)"
        />
      </svg>
      <span>{label}</span>
    </div>
  );
}

export default InkLoader;
