# AGENTS.md

This repo is **The Solo Founder Handbook**: a free, interactive course on AI engineering for non-technical solo founders, by Patois Labs, LLC. It has two audiences, and every change must serve both:

1. **People** read it as a website (solofounderhandbook.com).
2. **Coding agents** (Claude Code, Codex, Antigravity, Cursor and others) read it to guide a founder: `/llms.txt`, `/llms-full.txt` and the `agent/` folder.

## If you are an agent helping a founder build their product

Start at `agent/README.md`. Run the intake interview in `agent/intake/`, then use the decision trees and templates. Do not edit this repo for that; work in the founder's own project folder.

## If you are an agent working on this repo

- **Stack:** Astro (static, no backend), Preact islands for interactive pieces, Pagefind for search.
- **Lessons:** one file per module in `src/content/modules/<part>/NN-slug.mdx`. Frontmatter schema: `src/content.config.ts`. Every `## Heading` becomes one clickable step on the site, so keep one idea per `##` section. A heading starting with "The story" gets the story style.
- **Lesson shape:** the story (a real Patois Labs experience), then the technical steps, a "Try it", the `agentPrompt`, a quiz, and videos/links. Teach the concept first; the story is the hook.
- **Plain Markdown first.** Agents read the same files. Interactive components (`<Tokenizer />`, etc.) are replaced with a one-line note in `/llms-full.txt`, so the text around them must make sense without them.
- **Dates:** set `lastVerified` whenever you re-check a lesson's facts. The site warns readers after 4 and 6 months.
- **News:** weekly issues in `src/content/news/YYYY-MM-DD.md`. Drafts use `draft: true` and are never published without Brent's review.
- **Commands:** `npm run dev`, `npm run build` (also builds the search index), `npm run check`, `npm run stale`.

## Writing rules

- No em dashes in any reader-facing text. Use colons, commas, periods or two sentences.
- Plain words for people who have never shipped software. Explain a term the first time it appears.
- Call the home AI server "the Strix Halo", never by any private nickname.
- Every price, plan limit or quota needs a source link and the date it was checked.
- Not legal, tax or financial advice: say so where it matters.
- Only link to outside videos and articles; never copy their content in.

## Repo rules

- Maintainer commits (Brent's own sessions only): Brent is the only author, no `Co-Authored-By` lines, and commit with `git commit --trailer "Signed-off-by: Brent <brent@patoislabs.com>"`. Anyone else sending a pull request signs with their own name.
- Commit locally; Brent pushes once a day unless he says otherwise.
- Licenses (decided 2026-12-15): lessons in `src/content/` are CC BY 4.0 (`LICENSE-CONTENT.md`); code, `agent/` and templates are Apache 2.0 (`LICENSE`, `NOTICE`); names and logo are reserved (`TRADEMARKS.md`). Do not change them. Never copy outside text or video content into lessons: link only, since we cannot relicense it.
- Private working notes (stories list, facts sheet, writing guide, deploy steps, status) live in `docs/internal/`, which git ignores. Read them there if they exist; never commit them.
