import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { routing } from '@/i18n/routing';
import { getProject } from '@/lib/projects';
import { buildAlternates, buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

/**
 * Metadados do detalhe de um projeto. Usado pela página inteira e pela rota interceptada (modal),
 * para que as duas tenham o mesmo título e a mesma canonical (`/{locale}/projetos/{slug}`).
 */
export function projectMetadata(locale: string, slug: string): Metadata {
  if (!hasLocale(routing.locales, locale)) return {};
  const project = getProject(locale, slug);
  if (!project) return {};
  const path = `/projetos/${slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: buildAlternates(siteConfig.url, locale, path),
    openGraph: buildOpenGraph({
      base: siteConfig.url,
      siteName: siteConfig.name,
      locale,
      path,
      title: `${project.title} · ${siteConfig.name}`,
      description: project.summary,
      image: project.cover.src,
    }),
  };
}
