import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProjectDetail } from '@/components/project/project-detail';
import { Container } from '@/components/ui/container';
import { Link } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { getProject, getProjectSlugs } from '@/lib/projects';
import { buildAlternates, buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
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

export default async function ProjectPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(locale, slug);
  if (!project) notFound();
  const t = await getTranslations('Projects');

  return (
    <Container className="pb-24 pt-36">
      <Link
        href="/projetos"
        className="mb-10 inline-flex items-center gap-2 font-label text-sm uppercase tracking-wide text-fg-smooth hover:text-fg"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {t('back')}
      </Link>
      <ProjectDetail project={project} titleId={`project-${slug}-title`} />
    </Container>
  );
}
