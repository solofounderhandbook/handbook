# Choosing the founder's lessons

Lessons are listed in `/llms.txt` with their slug, status, minutes and "skip if founder knows" tags (the same data
is in each lesson's frontmatter). Use these rules to build a
path. Write it into `FOUNDER-BRIEF.md` in three groups: **first session**, **later**, **skip for now**.

## First session
Size it to the founder's first week: add up lesson `minutes` until you reach about half their weekly hours (the
other half is for doing the "Try it" steps).
Everyone who has never shipped software, in this order:
1. `start-here` (Your first hour)
2. `words-youll-hear`
3. `choosing-your-agent`, then `coding-tools`
4. `git-without-fear`
Add `your-computer` if they have never used a terminal. Add `security-basics` early if the brief has private data.

## Later, in order
`plans-and-costs`, `rules-for-your-agent`, `vibe-coding-101`, `vision-prompt`, `your-first-poc`, `testing`,
`commits-ci-cd`, `prs-and-releases`, then by product:
- **AI inside the product:** `how-llms-work`, `context`, `prompting`, `evals`, then `rag`, `tools-and-mcp`,
  `guardrails`, `agents-in-your-product` as needed. Voice products: `voice-and-ai-apis`, later `voice-agents`.
- **Private data:** `security-basics`, `protecting-your-api-bill`, `kill-switches`, `safe-downloads`.
- **Web app:** `running-locally`, `hosting`, `domains-and-email`.
- **Mobile app:** `choosing-a-stack`, `app-stores`.
- **Selling it:** `pricing-ai-products`, `after-launch`, `licensing`, `startup-programs`.

## Skip for now
- Anything whose `skipIfKnows` tag matches what the founder already knows (ask a quick check question; owning a tool
  is not the same as knowing it).
- `forming-a-company` if they already have a company (but keep `pricing-ai-products` and taxes on sales in mind).
- The "Going further" part (deep research, voice agents, fine-tuning, images and video) unless the product needs it.
- `local-ai` and `hardware` unless they need privacy, have heavy daily AI use, want to avoid subscriptions, or already own a capable machine (64 GB or more of memory, or a graphics card with 16 GB or more of video memory).

## Lessons that are still outlines
If a lesson's status is `outline`, teach its outline points yourself in plain words, link the videos it lists, and
tell the founder the full lesson is coming.
