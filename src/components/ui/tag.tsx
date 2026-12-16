import type { ReactNode } from 'react';

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex rounded-lg border border-primary px-2 py-1 font-label text-xs font-semibold uppercase leading-none tracking-wide">
      {children}
    </span>
  );
}
