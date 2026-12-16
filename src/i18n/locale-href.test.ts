import { describe, expect, it } from 'vitest';
import { localeHref } from './locale-href';

describe('localeHref', () => {
  it('não deixa barra final antes do hash', () => {
    expect(localeHref('/', 'en', '#projetos')).toBe('/en#projetos');
  });

  it('mantém o caminho interno', () => {
    expect(localeHref('/projetos', 'en', '#x')).toBe('/en/projetos#x');
  });

  it('usa o prefixo do idioma padrão', () => {
    expect(localeHref('/', 'pt', '#sobre')).toBe('/pt#sobre');
  });
});
