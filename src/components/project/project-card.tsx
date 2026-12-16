import Image from 'next/image';
import { Tag } from '@/components/ui/tag';
import { Link } from '@/i18n/navigation';
import type { ProjectSummary } from '@/lib/projects';

type Props = {
  project: ProjectSummary;
  sizes: string;
  headingLevel: 'h2' | 'h3';
  preload?: boolean;
};

export function ProjectCard({ project, sizes, headingLevel: Heading, preload = false }: Props) {
  return (
    <article className="group flex h-full flex-col gap-4">
      <Link href={`/projetos/${project.slug}`} scroll={false} className="flex flex-col gap-4 rounded-xl">
        <div className="overflow-hidden rounded-xl border border-fg-faint transition-colors duration-400 ease-out group-hover:border-primary">
          <Image
            src={project.cover}
            alt=""
            sizes={sizes}
            preload={preload}
            placeholder="blur"
            className="aspect-[4/3] w-full object-cover transition-transform duration-400 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <Heading className="font-display text-xl font-bold leading-snug">{project.summary}</Heading>
        <p className="font-label text-sm uppercase tracking-wide text-fg-smooth">{project.title}</p>
      </Link>
      <ul className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Tag>{tag}</Tag>
          </li>
        ))}
      </ul>
    </article>
  );
}
