// Content checks that the build doesn't do: house writing rules.
// Usage: npm run check
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOTS = ['src/content', 'src/pages', 'agent', 'README.md'];
const RULES = [
  { re: /—/g, msg: 'em dash (use a colon, comma, period or two sentences)' },
  // Apple chips (M5, M5 Pro, M5 Max, M5 Ultra) are fine; the bare nickname is not.
  { re: /\bM5\b(?! (Pro|Max|Ultra)\b)(?<!Apple M5)/g, msg: 'private server nickname (say "the Strix Halo")' },
];

function* walk(p) {
  const s = statSync(p);
  if (s.isFile()) { if (/\.(mdx?|astro|ya?ml|ts|tsx)$/.test(p)) yield p; return; }
  for (const f of readdirSync(p)) yield* walk(join(p, f));
}

let problems = 0;
for (const root of ROOTS) {
  for (const file of walk(root)) {
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      for (const r of RULES) {
        if (r.re.test(line)) { problems++; console.log(`${relative('.', file)}:${i + 1}  ${r.msg}`); }
        r.re.lastIndex = 0;
      }
    });
  }
}
console.log(problems ? `\n${problems} problem(s) found.` : 'Content checks passed.');
process.exit(problems ? 1 : 0);
