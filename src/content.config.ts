// Content model. Each lesson is one Markdown/MDX file with this frontmatter.
// The same files feed the website and the agent side (llms.txt, AGENTS.md).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const PARTS = ['start', 'setup', 'ai', 'build', 'security', 'ship', 'business', 'advanced'] as const;

const video = z.object({
  title: z.string(),
  url: z.string(),
  creator: z.string(),
  minutes: z.number().optional(),
  why: z.string(),
});

const link = z.object({
  title: z.string(),
  url: z.string(),
  why: z.string(),
});

const quizQuestion = z.object({
  q: z.string(),
  options: z.array(z.string()).min(2),
  answer: z.number().int().min(0),
  explain: z.string(),
});

const modules = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/modules' }),
  schema: z.object({
    title: z.string(),
    part: z.enum(PARTS),
    order: z.number(),
    summary: z.string(),
    // outline = planned, draft = written but unreviewed, ready = reviewed by Brent
    status: z.enum(['outline', 'draft', 'ready']).default('outline'),
    lastVerified: z.coerce.date(),
    // minutes = reading time. doMinutes = rough time to do the Try it and any hands-on steps (0 = nothing to do).
    minutes: z.number().optional(),
    doMinutes: z.number().optional(),
    // Path filter: hide this module when the reader says they already know these.
    skipIfKnows: z.array(z.string()).default([]),
    // Only relevant to these product types; empty means everyone.
    productTypes: z.array(z.enum(['web', 'mobile', 'desktop', 'api', 'local'])).default([]),
    story: z
      .object({ title: z.string(), product: z.string().optional() })
      .optional(),
    agentPrompt: z.string().optional(),
    videos: z.array(video).default([]),
    links: z.array(link).default([]),
    quiz: z.array(quizQuestion).default([]),
    outline: z.array(z.string()).default([]),
    // Shown in a box at the top: what the reader can do after this lesson (2 to 3 items).
    goals: z.array(z.string()).default([]),
    // Shown on the last step: the 3 things to keep.
    remember: z.array(z.string()).default([]),
  }),
});

const newsItem = z.object({
  title: z.string(),
  // Links come from the weekly research task, so only plain https links are allowed.
  url: z.string().url().refine((u) => u.startsWith('https://'), 'news links must start with https://'),
  kind: z.enum(['model', 'tool', 'eval', 'company', 'research', 'other']),
  why: z.string(),
  lessons: z.array(z.string()).default([]),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    // An issue is only published when it says draft: false on purpose.
    draft: z.boolean().default(true),
    items: z.array(newsItem).default([]),
  }),
});

export const collections = { modules, news };
