// Decorative ink-wash landscape: three mountain layers that fade into the distance,
// like the "far mountains are pale, near mountains are dark" rule of shan shui painting.
function InkMountains({ className }) {
  return (
    <svg className={className} viewBox="0 0 320 140" aria-hidden="true">
      <defs>
        <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Sun / moon */}
      <circle cx="238" cy="34" r="14" fill="#b23a2e" opacity="0.85" />
      {/* Far mountains: palest */}
      <path
        d="M0 96 C30 70 52 58 78 74 C98 50 120 38 146 62 C170 44 196 30 226 58 C250 48 280 52 320 80 V140 H0Z"
        fill="url(#mist)"
        opacity="0.12"
      />
      {/* Middle mountains */}
      <path
        d="M0 112 C24 92 44 80 70 98 C92 76 118 70 140 92 C160 84 178 74 204 96 C232 80 262 86 320 108 V140 H0Z"
        fill="url(#mist)"
        opacity="0.22"
      />
      {/* Near hills: darkest */}
      <path
        d="M0 128 C40 114 70 110 104 122 C140 108 176 110 210 124 C246 114 284 116 320 126 V140 H0Z"
        fill="url(#mist)"
        opacity="0.38"
      />
      {/* A small boat: the traveller */}
      <path d="M150 132 q10 5 22 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M161 131 v-9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export default InkMountains;
