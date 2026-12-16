import { describe, expect, it } from 'vitest';
import { findProject, selectFeatured, selectProjects } from './select';

const all = [
  { slug: 'b', locale: 'pt', order: 2, featured: true },
  { slug: 'a', locale: 'pt', order: 1, featured: false },
  { slug: 'a', locale: 'en', order: 1, featured: false },
  { slug: 'c', locale: 'pt', order: 2, featured: true },
];

describe('selectProjects', () => {
  it('keeps only the requested locale, sorted by order then slug', () => {
    expect(selectProjects(all, 'pt').map((p) => p.slug)).toEqual(['a', 'b', 'c']);
  });

  it('returns an empty list for a locale without projects', () => {
    expect(selectProjects(all, 'es')).toEqual([]);
  });

  it('does not mutate the input', () => {
    const before = all.map((p) => p.slug);
    selectProjects(all, 'pt');
    expect(all.map((p) => p.slug)).toEqual(before);
  });
});

describe('selectFeatured', () => {
  it('keeps only featured projects of the locale, in order', () => {
    expect(selectFeatured(all, 'pt').map((p) => p.slug)).toEqual(['b', 'c']);
  });

  it('returns an empty list when the locale has no featured project', () => {
    expect(selectFeatured(all, 'en')).toEqual([]);
  });
});

describe('findProject', () => {
  it('finds by locale and slug', () => {
    expect(findProject(all, 'en', 'a')).toEqual({ slug: 'a', locale: 'en', order: 1, featured: false });
  });

  it('returns undefined for an unknown slug', () => {
    expect(findProject(all, 'pt', 'zzz')).toBeUndefined();
  });

  it('returns undefined when the slug exists only in another locale', () => {
    expect(findProject(all, 'en', 'b')).toBeUndefined();
  });
});
