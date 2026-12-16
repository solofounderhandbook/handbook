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
  vite: {
    resolve: {
      // The embeddings demo runs on the CPU. Use ONNX Runtime's plain CPU build, whose
      // engine file (about 14 MB) fits Cloudflare Pages' 25 MB per-file limit.
      alias: [{ find: /^onnxruntime-web\/webgpu$/, replacement: 'onnxruntime-web/wasm' }],
    },
  },
  markdown: {
    rehypePlugins: [rehypeGlossary, rehypeLessonSteps],
  },
});
