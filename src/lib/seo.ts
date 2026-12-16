import { LOCALE_META, routing, type Locale } from '@/i18n/routing';

export function localizedUrl(base: string, locale: Locale, path = ''): string {
  return `${base}/${locale}${path}`;
}

export function buildAlternates(base: string, locale: Locale, path = '') {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[LOCALE_META[l].htmlLang] = localizedUrl(base, l, path);
  languages['x-default'] = localizedUrl(base, routing.defaultLocale, path);
  return { canonical: localizedUrl(base, locale, path), languages };
}

type OpenGraphInput = {
  base: string;
  siteName: string;
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
};

export function buildOpenGraph({ base, siteName, locale, path = '', title, description, image = '/og.png' }: OpenGraphInput) {
  return {
    type: 'website' as const,
    siteName,
    locale: LOCALE_META[locale].ogLocale,
    url: localizedUrl(base, locale, path),
    title,
    description,
    images: [image],
  };
}
