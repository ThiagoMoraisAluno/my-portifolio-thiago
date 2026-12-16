'use client';

import { useTranslations } from 'next-intl';
import { NAV_ITEMS } from './nav-items';
import { SectionLink } from './section-link';

export function MobileNav() {
  const t = useTranslations('Nav');

  return (
    <nav
      aria-label={t('label')}
      className="mobile-nav fixed inset-x-0 bottom-0 z-40 border-t border-fg-faint bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-5">
        {NAV_ITEMS.map(({ key, anchor, Icon }) => (
          <li key={key}>
            <SectionLink anchor={anchor} className="flex flex-col items-center gap-1 py-3 text-fg-smooth active:text-fg">
              <Icon className="size-5" aria-hidden />
              <span className="font-label text-[0.7rem] uppercase">{t(key)}</span>
            </SectionLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
