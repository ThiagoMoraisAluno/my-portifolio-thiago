import { s } from 'velite';

/** Só https: evita `javascript:` e links inseguros nos botões do case. */
const httpsUrl = s.string().url().startsWith('https://', 'Use uma URL que comece com https://');

/** Campos do frontmatter que não dependem de arquivo (imagens, caminho e corpo ficam no velite.config). */
export const projectFields = {
  title: s.string().min(1).max(120),
  summary: s.string().min(1).max(200),
  client: s.string().min(1),
  year: s.number().int(),
  tags: s.array(s.string().min(1)).min(1),
  liveUrl: httpsUrl.optional(),
  repoUrl: httpsUrl.optional(),
  order: s.number(),
  featured: s.boolean(),
};
