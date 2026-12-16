import type { CSSProperties } from 'react';

type LogoProps = {
  className?: string;
  /** `color`: parte clara segue `currentColor` e a verde mantém a cor da marca. `mono`: tudo em `currentColor`. */
  variant?: 'color' | 'mono';
};

function maskStyle(src: string): CSSProperties {
  const value = `url(${src}) center / contain no-repeat`;
  return { mask: value, WebkitMask: value };
}

/**
 * Símbolo da marca. A parte clara é uma máscara pintada com `currentColor` para acompanhar o tema
 * (branca no escuro, escura no claro); a parte verde é a imagem original.
 */
export function Logo({ className = '', variant = 'color' }: LogoProps) {
  if (variant === 'mono') {
    return (
      <span
        aria-hidden="true"
        className={`inline-block bg-current ${className}`}
        style={maskStyle('/brand/logo-mono.webp')}
      />
    );
  }

  return (
    <span aria-hidden="true" className={`relative inline-block ${className}`}>
      <span className="absolute inset-0 bg-current" style={maskStyle('/brand/logo-base.webp')} />
      <span
        className="absolute inset-0 bg-contain bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/brand/logo-accent.webp)' }}
      />
    </span>
  );
}

/** Nome da marca exibido ao lado do símbolo no header. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`logo-wordmark ${className}`}>
      thi<span className="text-primary">code</span>studio<span className="text-primary">.</span>
    </span>
  );
}
