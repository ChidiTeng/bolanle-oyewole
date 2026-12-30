import { useState } from 'react';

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
  const [angle, setAngle] = useState(0);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const deg = Math.atan2(e.clientY - cy, e.clientX - cx) * (180 / Math.PI) + 45;
    setAngle(deg);
  };

  return (
    <div
      className="contact-art-wrap"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setAngle(0)}
      aria-hidden="true"
    >
      <svg className="contact-art" viewBox="0 0 280 260" fill="none">
        <defs>
          <radialGradient id="contactGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#a98b52" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#6b1630" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#6b1630" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft ambient glow */}
        <circle cx="150" cy="130" r="118" fill="url(#contactGlow)" />

        {/* Outer rotating dashed ring */}
        <circle
          className="art-ring-outer"
          cx="150"
          cy="130"
          r="102"
          stroke="#6b1630"
          strokeOpacity="0.34"
          strokeWidth="2.25"
          strokeDasharray="10 8"
        />

        {/* Middle counter-rotating gold ring */}
        <circle
          className="art-ring-mid"
          cx="150"
          cy="130"
          r="72"
          stroke="#a98b52"
          strokeWidth="2.5"
          strokeDasharray="6 7"
        />

        {/* Inner bold burgundy ring */}
        <circle
          className="art-ring-inner"
          cx="150"
          cy="130"
          r="42"
          stroke="#6b1630"
          strokeWidth="2.75"
          fill="#ffffff"
          fillOpacity="0.55"
        />

        {/* Crosshair axes */}
        <path
          d="M34 130h232M150 14v232"
          stroke="#6b1630"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />

        {/* Interactive compass needle & orbital nodes */}
        <g
          className="art-needle"
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: '150px 130px',
          }}
        >
          <path
            d="M84 196L216 64"
            stroke="#a98b52"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="216" cy="64" r="6.5" fill="#a98b52" stroke="#ffffff" strokeWidth="2" />
          <circle cx="84" cy="196" r="5" fill="#6b1630" />
        </g>

        {/* Breathing center beacon */}
        <circle className="art-pulse" cx="150" cy="130" r="14" fill="#6b1630" fillOpacity="0.22" />
        <circle className="art-core" cx="150" cy="130" r="8" fill="#6b1630" stroke="#ffffff" strokeWidth="2" />
      </svg>
    </div>
  );
}
