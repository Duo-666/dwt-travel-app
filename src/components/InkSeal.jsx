// The Inkpath logo: a vermilion seal stamp (印章) carrying the character 墨 ("ink").
// The slightly uneven inner border imitates the hand-carved edge of a real seal.
function InkSeal({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label="Inkpath seal">
      <rect x="2" y="2" width="60" height="60" rx="10" fill="#b23a2e" />
      <path
        d="M9 10.5 Q32 8 55 9.5 Q56.5 32 54.5 54.5 Q32 56 9.5 54.5 Q7.5 32 9 10.5Z"
        fill="none"
        stroke="#f5f0e6"
        strokeWidth="2.2"
        opacity="0.9"
      />
      <text
        x="32"
        y="33"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="34"
        fontFamily="'STKaiti', 'KaiTi', 'Kaiti SC', serif"
        fontWeight="700"
        fill="#f5f0e6"
      >
        墨
      </text>
    </svg>
  );
}

export default InkSeal;
