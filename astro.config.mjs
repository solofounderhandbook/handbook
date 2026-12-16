// The Solo Founder Handbook: site configuration.
// Static site, no backend. Interactive pieces are Preact islands.
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { rehypeLessonSteps } from './src/lib/rehype-lesson-steps.mjs';
import { rehypeGlossary } from './src/lib/rehype-glossary.mjs';

export default defineConfig({
  site: 'https://solofounderhandbook.com',
  trailingSlash: 'ignore',
  integrations: [mdx(), preact(), sitemap()],
  markdown: {
    rehypePlugins: [rehypeGlossary, rehypeLessonSteps],
  },
});
