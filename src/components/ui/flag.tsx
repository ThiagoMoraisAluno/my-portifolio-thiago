import { useId } from 'react';
import type { Locale } from '@/i18n/routing';

/** Bandeira circular do idioma (Brasil para `pt`, Estados Unidos para `en`). Decorativa. */
export function Flag({ locale, className = '' }: { locale: Locale; className?: string }) {
  const clipId = useId();
  return (
    <svg viewBox="0 0 512 512" aria-hidden="true" className={className}>
      <clipPath id={clipId}>
        <circle cx="256" cy="256" r="256" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>{locale === 'pt' ? <Brazil /> : <UnitedStates />}</g>
    </svg>
  );
}

function Brazil() {
  return (
    <>
      <rect width="512" height="512" fill="#009b3a" />
      <polygon points="256,72 456,256 256,440 56,256" fill="#fedf00" />
      <circle cx="256" cy="256" r="104" fill="#002776" />
      <path d="M156 232c64-26 136-18 198 22" stroke="#fff" strokeWidth="20" fill="none" />
    </>
  );
}

function UnitedStates() {
  const stripe = 512 / 13;
  return (
    <>
      <rect width="512" height="512" fill="#b22234" />
      {[1, 3, 5, 7, 9, 11].map((i) => (
        <rect key={i} y={i * stripe} width="512" height={stripe} fill="#fff" />
      ))}
      <rect width="256" height={stripe * 7} fill="#3c3b6e" />
      {[0, 1, 2, 3].flatMap((row) =>
        [0, 1, 2, 3].map((col) => (
          <circle key={`${row}-${col}`} cx={44 + col * 56 + (row % 2) * 28} cy={44 + row * 58} r="11" fill="#fff" />
        )),
      )}
    </>
  );
}
