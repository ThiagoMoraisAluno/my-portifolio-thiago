import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['pt', 'en'],
  defaultLocale: 'pt',
  // O hreflang sai dos metadados (Task 12); o header `Link` do proxy teria outro x-default.
  alternateLinks: false,
});

export type Locale = (typeof routing.locales)[number];

/** Códigos de cada idioma em cada contexto: `<html lang>`/hreflang e `og:locale`. */
export const LOCALE_META: Record<Locale, { htmlLang: string; ogLocale: string }> = {
  pt: { htmlLang: 'pt-BR', ogLocale: 'pt_BR' },
  en: { htmlLang: 'en', ogLocale: 'en_US' },
};
