'use client';

import { useTranslations } from 'next-intl';
import { Logo, Wordmark } from '@/components/ui/logo';
import { useHeaderState } from '@/hooks/use-header-state';
import { LocaleSwitcher } from './locale-switcher';
import { NAV_ITEMS } from './nav-items';
import { SectionLink } from './section-link';
import { ThemeToggle } from './theme-toggle';

const navLinkClasses =
  'relative font-label text-sm uppercase tracking-wide text-fg-smooth transition-colors duration-200 hover:text-fg after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100';

export function Header() {
  const t = useTranslations('Nav');
  const { hidden, scrolled } = useHeaderState();

  return (
    <header className="site-header" data-hidden={hidden} data-scrolled={scrolled}>
      <div className="site-header__bar">
        <SectionLink anchor="inicio" aria-label={`thicodestudio, ${t('home')}`} className="logo-link text-fg">
          <Logo className="size-10" />
          <Wordmark />
        </SectionLink>

        <nav aria-label={t('label')} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map(({ key, anchor }) => (
              <li key={key}>
                <SectionLink anchor={anchor} className={navLinkClasses}>
                  {t(key)}
                </SectionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LocaleSwitcher />
        </div>
      </div>
    </header>
  );
}
