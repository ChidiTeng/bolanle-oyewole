export function ServiceMotif({ id }) {
  const common = {
    width: 44,
    height: 44,
    viewBox: '0 0 44 44',
    fill: 'none',
    'aria-hidden': true,
    className: 'svc-motif',
  };

  if (id === 'strategy-session') {
    return (
      <svg {...common}>
        <rect width="44" height="44" rx="12" fill="#f8f4f3" />
        <circle cx="22" cy="22" r="11" stroke="#6b1630" strokeWidth="1.5" />
        <path
          d="M22 8v5M22 31v5M8 22h5M31 22h5"
          stroke="#a98b52"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="22" r="3" fill="#a98b52" />
      </svg>
    );
  }

  if (id === 'strategic-partner') {
    return (
      <svg {...common}>
        <rect width="44" height="44" rx="12" fill="#f8f4f3" />
        <circle cx="18.5" cy="22" r="8.5" stroke="#6b1630" strokeWidth="1.5" />
        <circle cx="25.5" cy="22" r="8.5" stroke="#a98b52" strokeWidth="1.5" />
        <circle cx="22" cy="22" r="2" fill="#6b1630" />
      </svg>
    );
  }

  if (id === 'project') {
    return (
      <svg {...common}>
        <rect width="44" height="44" rx="12" fill="#f8f4f3" />
        <rect x="11" y="11" width="9" height="9" rx="2" stroke="#6b1630" strokeWidth="1.5" />
        <rect x="24" y="11" width="9" height="9" rx="2" stroke="#a98b52" strokeWidth="1.5" />
        <rect x="11" y="24" width="9" height="9" rx="2" stroke="#a98b52" strokeWidth="1.5" />
        <rect x="24" y="24" width="9" height="9" rx="2" fill="#6b1630" fillOpacity="0.12" stroke="#6b1630" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect width="44" height="44" rx="12" fill="#f8f4f3" />
      <circle cx="16" cy="22" r="3" fill="#6b1630" />
      <path
        d="M21.5 16.5a8 8 0 0 1 0 11"
        stroke="#6b1630"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M26 12.5a13.5 13.5 0 0 1 0 19"
        stroke="#a98b52"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M30.5 9.5a18 18 0 0 1 0 25"
        stroke="#6b1630"
        strokeOpacity="0.35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AboutArtwork() {
  return (
    <svg
      className="about-art"
      viewBox="0 0 360 220"
      fill="none"
      aria-hidden="true"
    >
      {/* Subtle architectural grid */}
      <path
        d="M24 196H336M24 152H336M24 108H336"
        stroke="#e3dadb"
        strokeWidth="1"
        strokeDasharray="3 5"
      />
      {/* Layered arches representing enterprise & economic foundations */}
      <path
        d="M44 196V122a56 56 0 0 1 112 0v74"
        stroke="#6b1630"
        strokeWidth="1.5"
      />
      <path
        d="M72 196V126a28 28 0 0 1 56 0v70"
        stroke="#a98b52"
        strokeWidth="1.5"
      />
      {/* Intersecting strategy orbit & meridian */}
      <circle cx="228" cy="112" r="64" stroke="#6b1630" strokeOpacity="0.28" strokeWidth="1.5" />
      <circle cx="228" cy="112" r="40" stroke="#a98b52" strokeWidth="1.5" />
      <ellipse
        cx="228"
        cy="112"
        rx="64"
        ry="22"
        transform="rotate(-18 228 112)"
        stroke="#6b1630"
        strokeWidth="1.5"
      />
      {/* Focal nodes */}
      <circle cx="100" cy="66" r="4" fill="#a98b52" />
      <circle cx="228" cy="112" r="5" fill="#6b1630" />
      <circle cx="288" cy="92" r="3.5" fill="#a98b52" />
    </svg>
  );
}

export function ContactArtwork() {
  return (
    <svg
      className="contact-art"
      viewBox="0 0 280 260"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="150" cy="130" r="102" stroke="#e3dadb" strokeWidth="1.5" />
      <circle cx="150" cy="130" r="72" stroke="#a98b52" strokeOpacity="0.7" strokeWidth="1.5" strokeDasharray="4 6" />
      <circle cx="150" cy="130" r="42" stroke="#6b1630" strokeWidth="1.5" />
      <path
        d="M36 130h228M150 18v224"
        stroke="#6b1630"
        strokeOpacity="0.22"
        strokeWidth="1.25"
      />
      <path
        d="M92 188L208 72"
        stroke="#a98b52"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="150" cy="130" r="6" fill="#6b1630" />
      <circle cx="208" cy="72" r="4.5" fill="#a98b52" />
      <circle cx="92" cy="188" r="3.5" fill="#6b1630" fillOpacity="0.45" />
    </svg>
  );
}
