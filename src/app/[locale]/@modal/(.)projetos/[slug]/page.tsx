import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ProjectDetail } from '@/components/project/project-detail';
import { ProjectModal } from '@/components/project/project-modal';
import { getProject, getProjectSlugs } from '@/lib/projects';

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return getProjectSlugs().map((slug) => ({ slug }));
}

export default async function ProjectModalPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(locale, slug);
  if (!project) notFound();
  const t = await getTranslations('Projects');
  const titleId = `project-${slug}-modal-title`;

  return (
    <ProjectModal closeLabel={t('close')} labelledBy={titleId}>
      <ProjectDetail project={project} titleId={titleId} />
    </ProjectModal>
  );
}
