type Selectable = { slug: string; locale: string; order: number };

export function selectProjects<T extends Selectable>(all: readonly T[], locale: string): T[] {
  return all
    .filter((project) => project.locale === locale)
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function selectFeatured<T extends Selectable & { featured: boolean }>(all: readonly T[], locale: string): T[] {
  return selectProjects(all, locale).filter((project) => project.featured);
}

export function findProject<T extends Selectable>(all: readonly T[], locale: string, slug: string): T | undefined {
  return all.find((project) => project.locale === locale && project.slug === slug);
}
