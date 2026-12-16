import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MDXContent } from '@/components/mdx-content';
import { buttonClasses, buttonIconClasses } from '@/components/ui/button';
import { Tag } from '@/components/ui/tag';
import type { Project } from '@/lib/projects';

type Props = { project: Project; titleId: string };

export function ProjectDetail({ project, titleId }: Props) {
  const t = useTranslations('Projects');
  const images = [{ src: project.cover, caption: undefined as string | undefined }, ...project.gallery];

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="flex flex-col gap-6 self-start lg:sticky lg:top-[var(--header-offset)]">
        <h1 id={titleId} className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-tight">
          {project.title}
        </h1>
        <dl className="flex gap-8 font-label text-sm uppercase tracking-wide text-fg-smooth">
          <div>
            <dt>{t('client')}</dt>
            <dd className="text-fg">{project.client}</dd>
          </div>
          <div>
            <dt>{t('year')}</dt>
            <dd className="text-fg">{project.year}</dd>
          </div>
        </dl>
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Tag>{tag}</Tag>
            </li>
          ))}
        </ul>
        <MDXContent code={project.body} />
        {(project.liveUrl || project.repoUrl) && (
          <div className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
                {t('live')}
                <ArrowUpRight className={buttonIconClasses} aria-hidden />
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses()}>
                {t('repo')}
                <ArrowUpRight className={buttonIconClasses} aria-hidden />
              </a>
            )}
          </div>
        )}
      </div>

      <ul className="flex flex-col gap-10">
        {images.map((image, index) => (
          <li key={image.src.src}>
            <figure className="flex flex-col gap-3">
              <Image
                src={image.src}
                alt={image.caption ?? ''}
                sizes="(min-width: 1024px) 58vw, 100vw"
                preload={index === 0}
                placeholder="blur"
                className="w-full rounded-2xl border border-fg-faint"
              />
              {image.caption && (
                <figcaption className="text-center font-label text-sm uppercase tracking-wide text-fg-smooth">
                  {image.caption}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </div>
  );
}
