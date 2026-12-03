// Shared SVG filters that turn clean vector shapes into "ink on rice paper".
// They are rendered once (in Layout) and any SVG in the app can use them,
// e.g. <path filter="url(#ink-wash)" />. No images are needed for the ink effects.
function InkFilters() {
  return (
    <svg className="svg-defs" aria-hidden="true" focusable="false">
      <defs>
        {/* Slightly wobbly edges, like a line drawn with a brush */}
        <filter id="ink-rough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>

        {/* Same idea, tuned for small 24px icons */}
        <filter id="ink-rough-sm" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="1.1" />
        </filter>

        {/* Worn seal: noise punches small gaps where the ink did not take,
            then the edges are warped so the stamp looks hand-carved */}
        <filter id="ink-worn" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="3" seed="4" result="noise" />
          <feColorMatrix
            in="noise"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -9 6.1"
            result="mask"
          />
          <feComposite in="SourceGraphic" in2="mask" operator="in" result="eroded" />
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="2" result="warp" />
          <feDisplacementMap in="eroded" in2="warp" scale="4" />
        </filter>

        {/* Ink wash: stretched noise distorts mountain outlines and a light blur
            softens them, like wet ink bleeding into paper */}
        <filter id="ink-wash" x="-5%" y="-20%" width="110%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.06" numOctaves="4" seed="11" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="18" />
          <feGaussianBlur stdDeviation="1.4" />
        </filter>

        {/* Soft mist that drifts between mountain layers. The blur spreads far beyond
            the thin shape, so the filter area is much taller than the shape itself;
            otherwise the mist would be cut off in a straight line. */}
        <filter id="ink-mist" x="-20%" y="-150%" width="140%" height="400%">
          <feGaussianBlur stdDeviation="9" />
        </filter>

        {/* Ink that fades out towards the bottom of a shape */}
        <linearGradient id="ink-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a1a1a" stopOpacity="1" />
          <stop offset="1" stopColor="#1a1a1a" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default InkFilters;
