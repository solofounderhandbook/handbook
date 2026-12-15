// Lists lessons by how long ago they were last verified, oldest first.
// Usage: npm run stale
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const base = 'src/content/modules';
const rows = [];
for (const part of readdirSync(base)) {
  for (const f of readdirSync(join(base, part))) {
    const text = readFileSync(join(base, part, f), 'utf8');
    const date = text.match(/^lastVerified:\s*(\S+)/m)?.[1];
    const status = text.match(/^status:\s*(\S+)/m)?.[1] ?? 'outline';
    const title = text.match(/^title:\s*"?(.+?)"?$/m)?.[1] ?? f;
    const months = date ? (Date.now() - new Date(date).getTime()) / (1000 * 60 * 60 * 24 * 30.44) : Infinity;
    rows.push({ title, part, status, date, months });
  }
}
rows.sort((a, b) => b.months - a.months);
for (const r of rows) {
  const flag = r.months >= 6 ? 'RED   ' : r.months >= 4 ? 'YELLOW' : 'ok    ';
  console.log(`${flag} ${r.date ?? 'no date'}  ${r.status.padEnd(7)} ${r.part.padEnd(9)} ${r.title}`);
}
