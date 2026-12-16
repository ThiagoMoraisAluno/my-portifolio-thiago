'use client';

import { ChevronDown } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState, type MouseEvent } from 'react';
import { localeHref } from '@/i18n/locale-href';
import { Link, usePathname } from '@/i18n/navigation';
import { LOCALE_META, routing, type Locale } from '@/i18n/routing';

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
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    if (modified) return;
    event.preventDefault();
    window.location.replace(localeHref(pathname, locale, window.location.hash));
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-label={`${t('label')}: ${current.toUpperCase()}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="flex h-10 items-center gap-1 rounded-full border border-fg-faint px-3 font-label text-sm uppercase transition-transform duration-120 ease-out hover:border-primary active:scale-95"
      >
        {current}
        <ChevronDown className="size-4" aria-hidden />
      </button>
      <ul
        id={listId}
        data-open={open}
        inert={!open}
        className="absolute right-0 top-full mt-2 min-w-36 origin-top-right rounded-xl border border-fg-faint bg-bg p-1 shadow-lg transition-[opacity,scale] duration-180 ease-out data-[open=false]:pointer-events-none data-[open=false]:scale-[0.96] data-[open=false]:opacity-0 data-[open=false]:duration-120"
      >
        {routing.locales.map((locale) => (
          <li key={locale}>
            <Link
              href={pathname}
              locale={locale}
              replace
              prefetch={false}
              lang={LOCALE_META[locale].htmlLang}
              aria-current={locale === current ? 'true' : undefined}
              onClick={(event) => onSelect(event, locale)}
              className="block rounded-lg px-3 py-2 text-sm hover:bg-fg-faint aria-[current=true]:font-semibold dark:aria-[current=true]:text-primary"
            >
              {t(locale)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
