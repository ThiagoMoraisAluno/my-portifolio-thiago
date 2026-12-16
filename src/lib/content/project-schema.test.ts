import { s } from 'velite';
import { describe, expect, it } from 'vitest';
import { projectFields } from './project-schema';

const schema = s.object(projectFields);

const valid = {
  title: 'Projeto',
  summary: 'Resumo do projeto',
  client: 'Cliente',
  year: 2026,
  tags: ['Next.js'],
  liveUrl: 'https://example.com',
  order: 1,
  featured: true,
};

const accepts = (data: unknown) => schema.safeParse(data).success;

const without = (key: keyof typeof valid) =>
  Object.fromEntries(Object.entries(valid).filter(([name]) => name !== key));

describe('project frontmatter schema', () => {
  it('accepts a complete project', () => {
    expect(accepts(valid)).toBe(true);
  });

  it('accepts a project without live and repository links', () => {
    expect(accepts(without('liveUrl'))).toBe(true);
  });

  it('rejects a project without title', () => {
    expect(accepts(without('title'))).toBe(false);
  });

  it('rejects an empty tag list', () => {
    expect(accepts({ ...valid, tags: [] })).toBe(false);
  });

  it('rejects a non-integer year', () => {
    expect(accepts({ ...valid, year: 2026.5 })).toBe(false);
  });

  it('rejects links that are not https URLs', () => {
    expect(accepts({ ...valid, liveUrl: 'abc' })).toBe(false);
    expect(accepts({ ...valid, repoUrl: 'http://example.com' })).toBe(false);
    expect(accepts({ ...valid, liveUrl: 'javascript:alert(1)' })).toBe(false);
  });
});
