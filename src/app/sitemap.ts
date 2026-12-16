import type { MetadataRoute } from 'next';
import { routing } from '@/i18n/routing';
import { getProjectSlugs } from '@/lib/projects';
import { buildAlternates, localizedUrl } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/projetos', ...getProjectSlugs().map((slug) => `/projetos/${slug}`)];

  return paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: localizedUrl(siteConfig.url, locale, path),
      alternates: { languages: buildAlternates(siteConfig.url, locale, path).languages },
    })),
  );
}
