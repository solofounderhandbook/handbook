import { getCollection, type CollectionEntry } from 'astro:content';
import { PARTS } from '../data/site';

export type Module = CollectionEntry<'modules'>;

const partIndex = (id: string) => PARTS.findIndex((p) => p.id === id);

export async function getModules(): Promise<Module[]> {
  const all = await getCollection('modules');
  return all.sort((a, b) => partIndex(a.data.part) - partIndex(b.data.part) || a.data.order - b.data.order);
}

/** URL slug: the file name without the leading number, e.g. "03-git-without-fear" -> "git-without-fear". */
export function slugOf(m: Module): string {
  const base = m.id.split('/').pop() ?? m.id;
  return base.replace(/^\d+-/, '');
}

export async function getNews() {
  const all = await getCollection('news', (e) => !e.data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

/** Turns lesson MDX into plain Markdown for coding agents: interactive components become a one-line note. */
export function toAgentMarkdown(body: string, url: string): string {
  return body
    .replace(/^import .*$/gm, '')
    // Videos become a plain link.
    .replace(/<Video\b([^>]*?)\/>/g, (_m, attrs) => {
      const get = (k: string) => attrs.match(new RegExp(`${k}=["']([^"']*)["']`))?.[1];
      return `> Video: [${get('title') ?? 'video'}](https://www.youtube.com/watch?v=${get('id')})${get('creator') ? ` by ${get('creator')}` : ''}`;
    })
    // Quick checks: keep the question and options, add the answer for the agent.
    .replace(/<QuickCheck\b[^>]*answer=\{?["']?(\d+)["']?\}?[^>]*>([\s\S]*?)<\/QuickCheck>/g, (_m, n, inner) => `**Quick check** (answer: option ${n})\n${inner.trim()}\n`)
    // Guess: the question, then the answer.
    .replace(/<Guess\b[^>]*q=["']([^"']*)["'][^>]*>([\s\S]*?)<\/Guess>/g, (_m, q, inner) => `**Think first:** ${q}\n\n${inner.trim()}\n`)
    // Stuck: a heading line, then the fix.
    .replace(/<Stuck\b[^>]*title=["']([^"']*)["'][^>]*>([\s\S]*?)<\/Stuck>/g, (_m, t, inner) => `**Stuck? ${t}**\n\n${inner.trim()}\n`)
    // Done-when callouts get their label.
    .replace(/<Callout\b[^>]*type=["']done["'][^>]*>/g, "**You're done when:**\n")
    // Layout blocks (Flow, Cards, Callout, Checklist) wrap plain Markdown: keep the content, keep the title as a bold line.
    .replace(/<(Flow|Cards|Callout|Checklist)\b([^>]*)>/g, (_m, _n, attrs) => {
      const t = attrs.match(/title=["']([^"']*)["']/)?.[1];
      return t ? `**${t}**\n` : '';
    })
    .replace(/<\/(Flow|Cards|Callout|Checklist)>/g, '')
    .replace(/<([A-Z][A-Za-z]+)[^>]*\/>/g, (_m, name) => `> Interactive on the website: ${name} (${url})`)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
