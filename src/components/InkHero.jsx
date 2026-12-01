// Home page painting: a shan shui (山水) landscape with a vertical poem.
// Layers follow the painter's rule "far mountains pale, near mountains dark",
// and each layer fades in after the previous one (see .ink-layer in index.css).
function InkHero() {
  // Small helper so every layer gets the next animation delay
  const layer = (i) => ({ className: 'ink-layer', style: { animationDelay: `${i * 0.25}s` } });

  return (
    <section className="ink-hero">
      <h1 className="ink-hero__tagline">Every road leaves a trace of ink.</h1>

      {/* Wang Wei (王维): "Walk to where the water ends, sit and watch the clouds rise" */}
      <p
        className="ink-hero__poem brush"
        lang="zh-Hans"
        aria-label="Walk to where the water ends, sit and watch the clouds rise. Wang Wei."
      >
        行到水穷处
        <br />
        坐看云起时
        <span className="ink-hero__poet">王维</span>
      </p>

      <svg className="ink-hero__art" viewBox="0 0 375 230" aria-hidden="true">
        {/* Red sun */}
        <g {...layer(0)}>
          <circle cx="150" cy="58" r="20" fill="#a8322a" opacity="0.85" filter="url(#ink-rough)" />
        </g>

        {/* Far peaks: the palest layer */}
        <g {...layer(1)}>
          <path
            filter="url(#ink-wash)"
            fill="url(#ink-fade)"
            opacity="0.16"
            d="M-10 150 C20 120 40 92 62 104 C80 70 96 44 118 70 C134 52 150 60 166 92 C190 60 214 40 240 82 C266 64 300 72 330 100 C350 92 370 98 390 112 V230 H-10Z"
          />
          {/* Band of mist in front of the far peaks */}
          <ellipse cx="160" cy="138" rx="190" ry="16" fill="#f3ede1" filter="url(#ink-mist)" opacity="0.95" />
        </g>

        {/* Middle range */}
        <g {...layer(2)}>
          <path
            filter="url(#ink-wash)"
            fill="url(#ink-fade)"
            opacity="0.34"
            d="M-10 182 C26 150 50 128 78 146 C96 120 112 110 132 136 C150 126 168 128 186 150 C214 124 240 118 268 146 C296 134 330 140 390 168 V230 H-10Z"
          />
        </g>

        {/* Near cliff with a pine tree: the darkest ink */}
        <g {...layer(3)}>
          <path
            filter="url(#ink-wash)"
            fill="#1a1a1a"
            opacity="0.78"
            d="M-10 230 V170 C10 160 22 150 36 154 C46 140 56 140 66 160 C78 172 92 190 110 230Z"
          />
          <g stroke="#1a1a1a" strokeLinecap="round" fill="none" filter="url(#ink-rough)">
            <path d="M44 150 C48 132 46 118 54 104" strokeWidth="2.6" />
            <path
              d="M52 112 c-10 -2 -18 2 -24 0 M53 108 c8 -4 16 -2 22 -6 M50 124 c-8 0 -14 4 -20 2 M51 120 c8 -2 14 0 20 -4"
              strokeWidth="3.2"
              opacity="0.85"
            />
          </g>
        </g>

        {/* Water, a small boat (the traveller) and two birds */}
        <g {...layer(4)}>
          <g stroke="#1a1a1a" strokeLinecap="round" fill="none" opacity="0.5" filter="url(#ink-rough)">
            <path d="M150 214 h40 M210 220 h28 M128 222 h18" strokeWidth="1.2" />
          </g>
          <g filter="url(#ink-rough)">
            <path d="M188 204 q16 7 34 0 q-17 3 -34 0z" fill="#1a1a1a" />
            <path d="M204 203 v-15" stroke="#1a1a1a" strokeWidth="1.4" />
            <circle cx="210" cy="198" r="2.6" fill="#1a1a1a" />
          </g>
          <g stroke="#1a1a1a" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.75">
            <path d="M176 66 q5 -5 9 0 q4 -5 9 0" />
            <path d="M200 52 q4 -4 7 0 q3 -4 7 0" />
          </g>
        </g>
      </svg>
    </section>
  );
}

export default InkHero;
