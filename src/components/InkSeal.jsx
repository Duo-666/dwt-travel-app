// The Inkpath logo: a vermilion seal stamp (印章) with the app's Chinese name 墨行
// carved in white ("yin" style), read top to bottom like a traditional seal.
// The #ink-worn filter (see InkFilters.jsx) gives it the uneven print of a real stamp.
// Pass label="" when the seal is only decoration next to visible text (screen readers skip it).
function InkSeal({ size = 36, label = 'Inkpath seal' }) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true };

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" {...a11y}>
      <g filter="url(#ink-worn)">
        <rect x="6" y="6" width="88" height="88" rx="7" fill="#a8322a" />
        <text x="50" y="47" textAnchor="middle" className="brush" fontSize="40" fill="#f3ede1">
          墨
        </text>
        <text x="50" y="86" textAnchor="middle" className="brush" fontSize="40" fill="#f3ede1">
          行
        </text>
      </g>
    </svg>
  );
}

export default InkSeal;
