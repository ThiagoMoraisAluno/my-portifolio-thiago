'use client';

import type { ReactNode } from 'react';
import { Link, usePathname } from '@/i18n/navigation';

type Props = { anchor: string; className?: string; 'aria-label'?: string; children: ReactNode };

export function SectionLink({ anchor, children, ...rest }: Props) {
  const isHome = usePathname() === '/';

  if (isHome) {
    return (
      <a href={`#${anchor}`} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={{ pathname: '/', hash: anchor }} {...rest}>
      {children}
    </Link>
  );
}
