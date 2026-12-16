import { describe, expect, it } from 'vitest';
import { buildAlternates, buildOpenGraph, localizedUrl } from './seo';

const base = 'https://site.test';

describe('localizedUrl', () => {
  it('builds the locale root without a trailing slash', () => {
    expect(localizedUrl(base, 'pt')).toBe('https://site.test/pt');
  });

  it('appends the path after the locale', () => {
    expect(localizedUrl(base, 'en', '/projetos/x')).toBe('https://site.test/en/projetos/x');
  });
});

describe('buildAlternates', () => {
  it('sets canonical to the current locale and lists every language', () => {
    expect(buildAlternates(base, 'en', '/projetos')).toEqual({
      canonical: 'https://site.test/en/projetos',
      languages: {
        'pt-BR': 'https://site.test/pt/projetos',
        en: 'https://site.test/en/projetos',
        'x-default': 'https://site.test/pt/projetos',
      },
    });
  });
});

describe('buildOpenGraph', () => {
  it('fills every field and uses the default image', () => {
    expect(
      buildOpenGraph({ base, siteName: 'Site', locale: 'pt', title: 'Título', description: 'Descrição' }),
    ).toEqual({
      type: 'website',
      siteName: 'Site',
      locale: 'pt_BR',
      url: 'https://site.test/pt',
      title: 'Título',
      description: 'Descrição',
      images: ['/og.png'],
    });
  });

  it('uses the page path and a custom image', () => {
    const og = buildOpenGraph({
      base,
      siteName: 'Site',
      locale: 'en',
      path: '/projetos/x',
      title: 'X',
      description: 'Y',
      image: '/static/cover.png',
    });
    expect(og.url).toBe('https://site.test/en/projetos/x');
    expect(og.locale).toBe('en_US');
    expect(og.images).toEqual(['/static/cover.png']);
  });
});
