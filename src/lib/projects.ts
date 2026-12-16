import { projects as allProjects, type Project } from '#site/content';
import { findProject, selectFeatured, selectProjects } from './content/select';

export type { Project };
export type ProjectSummary = Pick<Project, 'slug' | 'title' | 'summary' | 'tags' | 'cover'>;

export function getProjects(locale: string): Project[] {
  return selectProjects(allProjects, locale);
}

export function getFeaturedProjects(locale: string): Project[] {
  return selectFeatured(allProjects, locale);
}

export function getProject(locale: string, slug: string): Project | undefined {
  return findProject(allProjects, locale, slug);
}

export function getProjectSlugs(): string[] {
  return [...new Set(allProjects.map((project) => project.slug))];
}

export function toSummary(project: Project): ProjectSummary {
  return {
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    tags: project.tags,
    cover: project.cover,
  };
}
