export function Logo({ size = 34, variant = 'light' }) {
  const isDark = variant === 'dark';
  const bg = isDark ? '#ffffff' : '#6b1630';
  const strokeMain = isDark ? '#6b1630' : '#ffffff';
  const accent = '#a98b52';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="brand-mark"
    >
      <rect width="64" height="64" rx="14" fill={bg} />
      <rect
        x="3"
        y="3"
        width="58"
        height="58"
        rx="11"
        stroke={accent}
        strokeOpacity={isDark ? '0.45' : '0.38'}
        strokeWidth="1.5"
      />
      <path
        d="M16 19H27.5C31.366 19 34.5 22.134 34.5 26C34.5 28.65 33.02 30.95 30.85 32.12C33.42 33.24 35.2 35.8 35.2 38.75C35.2 42.75 31.95 46 27.95 46H16V19Z"
        stroke={strokeMain}
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M16 32.2H29.2"
        stroke={strokeMain}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="43.5" cy="36.5" r="8.5" stroke={accent} strokeWidth="3.2" />
      <circle cx="43.5" cy="21.5" r="2.4" fill={accent} />
    </svg>
  );
}
