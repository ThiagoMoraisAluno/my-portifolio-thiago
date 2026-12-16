import { defineCollection, defineConfig, s } from 'velite';
import { assertLocalePairs } from './src/lib/content/locale-pairs';
import { projectFields } from './src/lib/content/project-schema';

const projects = defineCollection({
  name: 'Project',
  pattern: 'projects/*/*.mdx',
  schema: s
    .object({
      ...projectFields,
      cover: s.image(),
      gallery: s.array(s.object({ src: s.image(), caption: s.string().optional() })).default([]),
      path: s.path(),
      body: s.mdx(),
    })
    .transform((data) => {
      const [, slug, locale] = data.path.split(/[\\/]/);
      return { ...data, slug, locale };
    }),
});

export default defineConfig({
  root: 'content',
  strict: process.env.VELITE_DEV !== '1',
  output: {
    data: '.velite',
    assets: 'public/static',
    base: '/static/',
    name: '[name]-[hash:6].[ext]',
    clean: true,
  },
  collections: { projects },
  prepare: ({ projects }) => {
    assertLocalePairs(projects);
  },
});
