import { describe, expect, it } from 'vitest';
import { routing } from '@/i18n/routing';
import { CONTENT_LOCALES, assertLocalePairs } from './locale-pairs';

describe('assertLocalePairs', () => {
  it('accepts projects that have every locale', () => {
    expect(() =>
      assertLocalePairs([
        { slug: 'a', locale: 'pt' },
        { slug: 'a', locale: 'en' },
      ]),
    ).not.toThrow();
  });

  it('accepts an empty list', () => {
    expect(() => assertLocalePairs([])).not.toThrow();
  });

  it('fails when a project misses a locale, naming project and file', () => {
    expect(() =>
      assertLocalePairs([
        { slug: 'a', locale: 'pt' },
        { slug: 'b', locale: 'pt' },
        { slug: 'b', locale: 'en' },
      ]),
    ).toThrow('Projeto "a" sem en.mdx');
  });

  it('fails on an unknown locale file', () => {
    expect(() => assertLocalePairs([{ slug: 'a', locale: 'es' }])).toThrow('idioma "es" inválido');
  });

  it('stays in sync with the routing locales', () => {
    expect([...CONTENT_LOCALES]).toEqual([...routing.locales]);
  });
});
