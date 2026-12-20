export const MapDrawing = () => (
  <svg
    viewBox="0 0 80 46"
    preserveAspectRatio="xMidYMid slice"
    aria-hidden="true"
  >
    <rect width="80" height="46" fill="#b4617a" />
    <path d="M20 11l13-4 13 4 13-4v28l-13 4-13-4-13 4z" fill="#fff8e6" />
    <path d="M33 7v28M46 11v28" stroke="#dcbfa8" strokeWidth="1.5" />
    <circle
      cx="43"
      cy="21"
      r="8"
      fill="none"
      stroke="#a8382b"
      strokeWidth="3.5"
    />
    <path
      d="M49 27l9 9"
      stroke="#a8382b"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  </svg>
);

export const PostageStamp = () => (
  <svg
    className="postage"
    viewBox="0 0 270 150"
    role="img"
    aria-label="A vintage stamp with a bear wearing glasses"
  >
    <path
      d="M140 8h122v134H140z"
      fill="#f0e2bd"
      stroke="#f0e2bd"
      strokeWidth="9"
      strokeDasharray="0 12"
      strokeLinecap="round"
    />
    <path d="M148 16h106v118H148z" fill="#a8482f" />
    <path
      d="M154 22h94v106h-94z"
      fill="none"
      stroke="#f0e2bd"
      strokeWidth="1.5"
    />
    <circle cx="180" cy="52" r="11" fill="#5a3220" />
    <circle cx="222" cy="52" r="11" fill="#5a3220" />
    <circle cx="201" cy="72" r="30" fill="#6e4029" />
    <ellipse cx="201" cy="84" rx="14" ry="11" fill="#e8c592" />
    <ellipse cx="201" cy="78" rx="5" ry="4" fill="#2d1a10" />
    <g fill="none" stroke="#2d1a10" strokeWidth="2.5">
      <circle cx="191" cy="67" r="8" />
      <circle cx="212" cy="67" r="8" />
      <path d="M199 67h5M196 87q5 5 10 0" />
    </g>
    <circle cx="191" cy="67" r="2.4" fill="#2d1a10" />
    <circle cx="212" cy="67" r="2.4" fill="#2d1a10" />
    <text
      x="201"
      y="121"
      textAnchor="middle"
      fontFamily="Young Serif, serif"
      fontSize="15"
      fill="#f0e2bd"
    >
      New York
    </text>
    <g fill="none" stroke="#33261b" strokeWidth="2.4" opacity=".72">
      <circle cx="78" cy="72" r="44" />
      <circle cx="78" cy="72" r="30" />
      <path d="M122 52q16-9 32 0t32 0M124 66q16-9 32 0t32 0M124 80q16-9 32 0t32 0M120 94q16-9 32 0t32 0" />
    </g>
    <text
      x="78"
      y="78"
      textAnchor="middle"
      fontFamily="Special Elite, monospace"
      fontSize="17"
      fill="#33261b"
      opacity=".8"
    >
      2026
    </text>
  </svg>
);
