export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect x="1.5" y="1.5" width="37" height="37" rx="10" fill="none" stroke="currentColor" strokeWidth="3" />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fontFamily="var(--font-mohave), sans-serif"
        fontSize="18"
        fontWeight="700"
        fill="currentColor"
      >
        TM
      </text>
    </svg>
  );
}
