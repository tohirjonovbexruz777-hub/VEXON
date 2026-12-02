export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="it-avlod-mark" x1="6" y1="4" x2="42" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#24D8E8" />
          <stop offset="0.55" stopColor="#4F7BFF" />
          <stop offset="1" stopColor="#7657FF" />
        </linearGradient>
      </defs>
      <path d="M24 4 40 11 24 18 8 11Z" fill="url(#it-avlod-mark)" />
      <path d="M14 14v5c0 2.3 4.5 3.8 10 3.8S34 21.3 34 19v-5l-10 5z" fill="url(#it-avlod-mark)" opacity=".5" />
      <path d="M39 11.4v7" stroke="url(#it-avlod-mark)" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="39" cy="19.8" r="1.8" fill="url(#it-avlod-mark)" />
      <rect x="5.5" y="23" width="2.6" height="2.6" rx=".8" fill="url(#it-avlod-mark)" opacity=".85" />
      <rect x="9.5" y="27.5" width="2" height="2" rx=".6" fill="url(#it-avlod-mark)" opacity=".6" />
      <text
        x="23"
        y="33"
        textAnchor="middle"
        fontFamily="Manrope, system-ui, sans-serif"
        fontSize="14"
        fontWeight="800"
        letterSpacing="-.4"
        fill="url(#it-avlod-mark)"
      >
        IT
      </text>
      <path
        d="M24 39c-3.8-2.4-8.2-2.4-12.4-.5v6.3c4.2-1.9 8.6-1.9 12.4.5 3.8-2.4 8.2-2.4 12.4-.5v-6.3C32.2 36.6 27.8 36.6 24 39z"
        fill="none"
        stroke="url(#it-avlod-mark)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M24 39v6.3" stroke="url(#it-avlod-mark)" strokeWidth="1.3" />
    </svg>
  );
}
