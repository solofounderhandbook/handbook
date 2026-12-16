// Tap-to-define terms: the first time a glossary term appears in a lesson's running text,
// it is wrapped in a focusable span that shows a one-line definition on hover or tap.
// Headings, links, code, buttons and summaries are left alone. Agents read the plain MDX,
// so this only affects the website.
import { readFileSync } from 'node:fs';

const { terms } = JSON.parse(readFileSync(new URL('../data/glossary.json', import.meta.url), 'utf8'));
// Longest patterns first, so "API key" wins over "API".
const entries = terms.flatMap((t) => t.patterns.map((p) => ({ p, def: t.def, id: t.patterns[0] })))
  .sort((a, b) => b.p.length - a.p.length);
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const re = new RegExp(`(?<![\\w.-])(${entries.map((e) => esc(e.p)).join('|')})(?![\\w-])`, 'g');
const SKIP = new Set(['a', 'code', 'pre', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'button', 'summary', 'figcaption', 'script', 'style']);

export function rehypeGlossary() {
  return (tree, file) => {
    const path = String(file?.path || file?.history?.[0] || '').replace(/\\/g, '/');
    if (!path.includes('/content/modules/')) return;
    const used = new Set();
    const walk = (node, skip) => {
      if (!node.children) return;
      const out = [];
      for (const child of node.children) {
        if (child.type === 'text' && !skip) { out.push(...split(child.value, used)); continue; }
        if (child.type === 'element') walk(child, skip || SKIP.has(child.tagName) || (child.properties?.className || []).includes('term'));
        else if (child.children) walk(child, skip || /^mdxJsx/.test(child.type) && /Video|QuickCheck/.test(child.name || ''));
        out.push(child);
      }
      node.children = out;
    };
    walk(tree, false);
  };
}

function split(text, used) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    const e = entries.find((x) => x.p === m[1]);
    if (!e || used.has(e.id)) continue;
    used.add(e.id);
    if (m.index > last) parts.push({ type: 'text', value: text.slice(last, m.index) });
    parts.push({
      type: 'element', tagName: 'span',
      properties: { className: ['term'], tabIndex: 0 },
      children: [
        { type: 'text', value: m[1] },
        { type: 'element', tagName: 'span', properties: { className: ['term-def'], role: 'tooltip' }, children: [{ type: 'text', value: e.def }] },
      ],
    });
    last = m.index + m[1].length;
  }
  if (!parts.length) return [{ type: 'text', value: text }];
  if (last < text.length) parts.push({ type: 'text', value: text.slice(last) });
  return parts;
}
