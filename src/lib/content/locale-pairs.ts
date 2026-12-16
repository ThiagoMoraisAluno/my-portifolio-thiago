export const CONTENT_LOCALES = ['pt', 'en'] as const;

type LocalizedEntry = { slug: string; locale: string };

/** Falha o build se um projeto tiver arquivo de idioma inválido ou faltar algum idioma. */
export function assertLocalePairs(entries: readonly LocalizedEntry[]): void {
  const localesBySlug = new Map<string, Set<string>>();

  for (const { slug, locale } of entries) {
    if (!(CONTENT_LOCALES as readonly string[]).includes(locale)) {
      throw new Error(`Projeto "${slug}": idioma "${locale}" inválido. Use ${CONTENT_LOCALES.map((l) => `${l}.mdx`).join(' ou ')}.`);
    }
    const locales = localesBySlug.get(slug) ?? new Set<string>();
    locales.add(locale);
    localesBySlug.set(slug, locales);
  }

  const problems = [...localesBySlug].flatMap(([slug, locales]) =>
    CONTENT_LOCALES.filter((locale) => !locales.has(locale)).map((locale) => `Projeto "${slug}" sem ${locale}.mdx`),
  );

  if (problems.length > 0) {
    throw new Error(problems.join('\n'));
  }
}
