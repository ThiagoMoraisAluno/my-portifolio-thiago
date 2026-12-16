import type { Metadata } from 'next';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Reveal } from '@/components/motion/reveal';
import { ProjectCard } from '@/components/project/project-card';
import { Container } from '@/components/ui/container';
import { routing } from '@/i18n/routing';
import { getProjects, toSummary } from '@/lib/projects';
import { buildAlternates, buildOpenGraph } from '@/lib/seo';
import { siteConfig } from '@/lib/site-config';

type Props = { params: Promise<{ locale: string }> };

const CARD_SIZES = '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw';
const PATH = '/projetos';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Projects' });
  return {
    title: t('title'),
    description: t('description'),
    alternates: buildAlternates(siteConfig.url, locale, PATH),
    openGraph: buildOpenGraph({
      base: siteConfig.url,
      siteName: siteConfig.name,
      locale,
      path: PATH,
      title: `${t('title')} · ${siteConfig.name}`,
      description: t('description'),
    }),
  };
}

export default async function ProjectsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Projects');
  const projects = getProjects(locale).map(toSummary);

  return (
    <Container className="pb-24 pt-40">
      <h1 className="font-display text-[clamp(3rem,8vw,6rem)] font-bold leading-none">{t('title')}</h1>
      <p className="mt-6 max-w-xl text-lg text-fg-smooth">{t('description')}</p>
      <ul className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.slug}>
            <Reveal delay={(index % 3) * 0.05} className="h-full">
              <ProjectCard project={project} sizes={CARD_SIZES} headingLevel="h2" preload={index === 0} />
            </Reveal>
          </li>
        ))}
      </ul>
    </Container>
  );
}
