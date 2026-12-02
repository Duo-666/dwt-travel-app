import useObjectUrl from '../hooks/useObjectUrl.js';

// Three ink-wash landscapes used as a cover when a journey has no photo yet.
// Each journey always gets the same one (chosen from its id), so the list looks
// varied but a journey does not change its picture between visits.
const SCENES = [
  // Red sun over karst peaks
  {
    paper: '#e9e1d1',
    render: () => (
      <>
        <circle cx="262" cy="38" r="14" fill="#a8322a" opacity="0.8" />
        <path filter="url(#ink-wash)" fill="#1a1a1a" opacity="0.22" d="M-10 90 C30 50 50 30 80 60 C100 20 120 10 150 50 C180 30 210 40 240 70 C270 50 300 60 350 80 V130 H-10Z" />
        <path filter="url(#ink-wash)" fill="#1a1a1a" opacity="0.55" d="M-10 118 V96 C40 80 70 76 110 92 C150 78 200 82 240 100 C280 90 320 94 350 104 V130Z" />
      </>
    ),
  },
  // Blue-green hills, flat water and birds
  {
    paper: '#e3e6e0',
    render: () => (
      <>
        <path filter="url(#ink-wash)" fill="#3d5a5b" opacity="0.3" d="M-10 80 C40 60 90 70 130 58 C180 44 220 60 260 50 C300 42 330 54 350 50 V130 H-10Z" />
        <path filter="url(#ink-wash)" fill="#1a1a1a" opacity="0.5" d="M-10 118 V100 C60 92 120 96 180 104 C240 96 300 98 350 92 V130Z" />
        <g stroke="#1a1a1a" fill="none" strokeWidth="1.6" opacity="0.7" strokeLinecap="round">
          <path d="M120 40 q5 -5 9 0 q4 -5 9 0" />
          <path d="M150 30 q4 -4 7 0 q3 -4 7 0" />
        </g>
      </>
    ),
  },
  // Tall misty cliff and a lone boat
  {
    paper: '#ece6da',
    render: () => (
      <>
        <path filter="url(#ink-wash)" fill="#1a1a1a" opacity="0.18" d="M170 130 C180 80 200 30 230 20 C250 40 260 80 300 90 C320 100 340 110 350 130Z" />
        <path filter="url(#ink-wash)" fill="#1a1a1a" opacity="0.6" d="M-10 130 V40 C10 30 30 50 40 70 C55 90 70 110 90 130Z" />
        <path d="M200 110 q12 5 26 0 q-13 2 -26 0z" fill="#1a1a1a" opacity="0.8" />
        <path d="M150 116 h30 M240 120 h22" stroke="#1a1a1a" strokeWidth="1" opacity="0.4" strokeLinecap="round" />
      </>
    ),
  },
];

// Shows the journey's cover photo if it has one, otherwise an ink landscape.
function TripCover({ trip, className = '' }) {
  const photoUrl = useObjectUrl(trip.coverPhoto);

  if (photoUrl) {
    return <img src={photoUrl} alt={`Cover photo of ${trip.name}`} className={`trip-cover ${className}`} />;
  }

  const scene = SCENES[(trip.id ?? 0) % SCENES.length];
  return (
    <svg
      className={`trip-cover ${className}`}
      viewBox="0 0 340 118"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="340" height="118" fill={scene.paper} />
      {scene.render()}
    </svg>
  );
}

export default TripCover;
