/** Brand emblem: Persian arch + family tree + the signature swoosh of the logo. */
export function Emblem({ className, accent = "#3FC1E0" }: { className?: string; accent?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M12 58 L12 28 C12 13.1 25.6 7.6 32 4 C38.4 7.6 52 13.1 52 28 L52 58"
        stroke="currentColor"
        strokeWidth="2.6"
      />
      <path d="M8 58 H56" stroke="currentColor" strokeWidth="2.6" />
      <path
        d="M32 52 V22 M32 40 C27 38 23.5 34.5 22 29 M32 34 C37 32 40.5 28.5 42 23"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <circle cx="32" cy="19" r="3.2" fill="currentColor" />
      <circle cx="21.4" cy="26.6" r="2.6" fill="currentColor" />
      <circle cx="42.6" cy="20.6" r="2.6" fill="currentColor" />
      <path d="M15 49 C25 39 38 34.5 52 35.5 C39 37.5 27.5 42 18.5 51 Z" fill={accent} />
    </svg>
  );
}
