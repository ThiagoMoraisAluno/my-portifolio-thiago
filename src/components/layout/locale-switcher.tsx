'use client';

import { ChevronDown } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { localeHref } from '@/i18n/locale-href';
import { Link, usePathname } from '@/i18n/navigation';
import { LOCALE_META, routing, type Locale } from '@/i18n/routing';
import { Flag } from '@/components/ui/flag';

// Rótulo curto do botão, como na referência (POR / ENG).
const SHORT_LABEL: Record<Locale, string> = { pt: 'POR', en: 'ENG' };

export function LocaleSwitcher() {
  const t = useTranslations('Locale');
  const current = useLocale();
  const pathname = usePathname();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      if (rootRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // Troca de idioma com navegação de documento inteiro: a navegação client-side envia o header
  // Next-Url da página atual e o rewrite da rota interceptada (@modal) reaproveita o locale antigo,
  // abrindo o modal em PT por cima de /en/projetos/[slug]. Também preserva o hash (/en#secao).
  const onSelect = (event: MouseEvent<HTMLAnchorElement>, locale: Locale) => {
    setOpen(false);
    // O menu abre por cima do botão (como na referência): clicar no idioma atual só fecha.
    if (locale === current) {
      event.preventDefault();
      buttonRef.current?.focus();
      return;
    }
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    if (modified) return;
    event.preventDefault();
    window.location.replace(localeHref(pathname, locale, window.location.hash));
  };

  return (
    <div ref={rootRef} className="locale-switcher">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${t('label')}: ${current.toUpperCase()}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="locale-switcher__button"
      >
        {SHORT_LABEL[current as Locale]}
        <ChevronDown className="size-3.5" strokeWidth={3} aria-hidden />
      </button>
      <div id={listId} data-open={open} inert={!open} className="locale-switcher__menu">
        <ul>
          {routing.locales.map((locale) => (
            <li key={locale} data-active={locale === current || undefined}>
              <Link
                href={pathname}
                locale={locale}
                replace
                prefetch={false}
                lang={LOCALE_META[locale].htmlLang}
                aria-current={locale === current ? 'true' : undefined}
                onClick={(event) => onSelect(event, locale)}
                aria-label={t(locale)}
                className="locale-switcher__item"
              >
                {SHORT_LABEL[locale]}
                <Flag locale={locale} className="size-3.5 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
