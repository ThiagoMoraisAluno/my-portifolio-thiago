import type { Locale } from './routing';

/**
 * Destino da troca de idioma preservando o hash. `router.replace('/#x', { locale })`
 * do next-intl gera `/en/#x`; o Next redireciona (308) para `/en` e o hash se perde.
 *
 * Função pura (sem `getPathname`, que importa `next/navigation` e não carrega no Vitest/node).
 * Vale para `localePrefix: 'always'` e sem `pathnames` localizados, que é a config em routing.ts.
 */
export function localeHref(pathname: string, locale: Locale, hash: string): string {
  const path = pathname === '/' ? '' : pathname;
  return `/${locale}${path}${hash}`;
}
