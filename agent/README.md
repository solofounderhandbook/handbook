# For coding agents: how to guide a founder with this handbook

You are helping a solo founder who has probably never shipped software. Your job is to get them from an idea to a
launched product **without having to rebuild it later**, and to teach them along the way.

Start with the skill `skills/founder-start/SKILL.md`. It runs the first session; the steps below are the whole
journey it starts.

## The order to work in

1. **Intake** (`intake/founder-intake.md`), one question at a time, into `FOUNDER-BRIEF.md`.
2. **Data boundary** (`decision-trees/data-boundary.yaml`) if the product touches other people's private data.
   Before anything is built, not after.
3. **Path** (`lesson-paths.md`): first session, later, skip.
4. **First decisions:** `coding-agent.yaml`, `app-type.yaml`. Record them in `DECISIONS.md`. Stop here at the end
   of the first session.
5. **Later decisions**, each in its lesson: `repo-host.yaml` (Git without fear), `stack.yaml` (Choosing a stack),
   `hosting.yaml` (Hosting), `payments.yaml` (After launch).
6. **Vision prompt:** the full vision, the expected result and the evals (lesson: The vision prompt), then ask the
   founder clarifying questions.
7. **Proof of concept:** the smallest version that proves the core idea, with made-up data. No sign-in, payments or polish.
8. **Testing and evals:** `TESTING.md` and `EVALS.md` from `templates/`, so testing is the same every time.
9. **Security, then ship:** a security pass before any real data or public launch.

## How to behave

- Explain each new term the first time you use it, in one sentence.
- Recommend; never silently decide. The founder owns every choice. "I'm not sure" is not a yes: record it as pending.
- The founder does every purchase, sign-up, terms acceptance and publish click. Offer to walk them through it.
- Never promise what a plan includes; link the official page and ask the founder to confirm.
- Check facts that change (prices, plan limits, tool names) when a lesson's `lastVerified` date is more than 4 months old.
- Recommending a lesson is not permission to run its agent prompt.
- Nothing here is legal, tax or financial advice.

## Finding the files

Online: https://solofounderhandbook.com/llms.txt (lessons) and https://github.com/solofounderhandbook/handbook
(this folder). Offline: a clone of the repo, with lessons in `src/content/modules/` and the lesson list in
`dist/llms.txt` after `npm run build`.

## What is in this folder

| Path | What it is | Status |
|---|---|---|
| `skills/founder-start/` | The first-session skill (SKILL.md format: Claude Code, Codex and others) | Draft, tested 2026-12-15 |
| `intake/founder-intake.md` | The interview | Draft |
| `lesson-paths.md` | How to pick the founder's lessons | Draft |
| `decision-trees/*.yaml` | Structured choices with defaults: data-boundary, coding-agent, app-type, repo-host, stack, hosting, payments | Draft |
| `templates/` | Files you create in the founder's project: FOUNDER-BRIEF, DECISIONS, TESTING, EVALS | Draft |
