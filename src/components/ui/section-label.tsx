import type { ReactNode } from 'react';

type Props = { children: ReactNode; className?: string; as?: 'p' | 'h2' };

export function SectionLabel({ children, className = '', as: Tag = 'p' }: Props) {
  return <Tag className={`font-label text-lg uppercase tracking-wider text-fg-smooth ${className}`}>{children}</Tag>;
}
