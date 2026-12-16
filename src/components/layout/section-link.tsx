'use client';

import type { ReactNode } from 'react';
import { AnchorLink } from '@/components/motion/anchor-link';
import { Link, usePathname } from '@/i18n/navigation';

type Props = { anchor: string; className?: string; 'aria-label'?: string; children: ReactNode };

export function SectionLink({ anchor, children, ...rest }: Props) {
  const isHome = usePathname() === '/';

  if (isHome) {
    return (
      <AnchorLink anchor={anchor} {...rest}>
        {children}
      </AnchorLink>
    );
  }

  return (
    <Link href={{ pathname: '/', hash: anchor }} {...rest}>
      {children}
    </Link>
  );
}
