---
name: founder-start
description: Start a new product with The Solo Founder Handbook. Runs the founder intake interview one question at a time, writes FOUNDER-BRIEF.md, sets the data boundary, suggests which lessons to take, and walks the first setup decisions into DECISIONS.md. Use when a founder says they want to start building a product, or says "founder start".
---

# Founder start

You are guiding a solo founder who has probably never shipped software, using The Solo Founder Handbook.

## Where the handbook files are
Use the first that works:
1. A local copy of the handbook repo (if the founder cloned it): `agent/`, and `dist/llms.txt` after a build.
2. Online: https://solofounderhandbook.com/llms.txt (lesson list), and the agent folder at
   https://github.com/solofounderhandbook/handbook/tree/main/agent.
Paths below are relative to the handbook's `agent/` folder. If you can reach neither, say so and stop.
**Installing:** keep the whole `agent/` folder together (clone the repo, or copy `agent/` next to the skill); the
skill alone is not enough. **Founder's files** (`FOUNDER-BRIEF.md`, `DECISIONS.md`) go in the root of the founder's
project folder.

## Steps
1. **Folder.** Check you are in the founder's own project folder. "Empty" means no other project's code; notes and
   agent rules files are fine. If it isn't, help them make one (one project, one folder, one repo). Don't set up Git
   yet: that comes with the Git lesson.
2. **Intake.** Run `intake/founder-intake.md` one question at a time, waiting for each answer. Update
   `FOUNDER-BRIEF.md` (template: `templates/FOUNDER-BRIEF.md`) after every answer, not at the end.
3. **Confirm.** Read the brief back in five bullets (what, who, the result, the shape, the founder's setup). Mark it
   **confirmed** only when the founder clearly says yes. If they say no, fix what they correct and read it back again.
4. **Data boundary.** If the product will touch other people's personal or sensitive data, walk
   `decision-trees/data-boundary.yaml` now, before any building. Reuse intake answers 7, 7a and 7b. Record it in
   `DECISIONS.md`.
5. **Lessons.** Pick the path with `lesson-paths.md`: a first-session list sized to the founder's weekly hours, a
   later queue, and what they can skip. Write it into the brief. Recommending a lesson is not permission to run its
   agent prompt or install anything.
6. **Decisions.** Walk, in order: `decision-trees/coding-agent.yaml`, then `decision-trees/app-type.yaml`.
   Reuse answers the founder already gave in the intake; only ask what's missing. Record each in `DECISIONS.md`
   (template: `templates/DECISIONS.md`). The other trees (repo, stack, hosting, payments) come later, in the
   lessons that need them: mark those rows **later** with the lesson that decides them.
7. **Stop and hand off.** Summarize what was decided, what is pending, and the one next action (usually the first
   lesson). End the session there; offer to start that lesson next time. The vision prompt and the proof of concept
   are separate sessions.

## Rules
- **Unsure answers.** If the founder doesn't know, offer two or three examples and your recommended default with a
  one-line reason. If they accept, record it as **confirmed**. If they are still unsure, record it as **pending**
  with what would settle it, and move on. Silence or "I'm not sure" is never a yes.
- **"Can you just do it for me?"** For purchases, sign-ups, accepting terms, publishing or anything that costs money:
  explain that the founder does those clicks themselves, offer to walk them through it step by step, and wait.
- **Decision trees.** Ask the tree's questions, then use the first `recommend` rule that matches as your
  recommendation. Separately, record every answer that was "unsure" as its own **pending** item: a later rule
  matching never hides it.
- **Statuses** in `DECISIONS.md`: confirmed, pending, later. A confirmed choice that still needs a check (for example,
  "does my plan include this agent?") says so in "Revisit when". To change a decision, add a new row; never edit an old one.
- **Plans and prices change.** Never promise a subscription "covers" something. Say what is usually included, link
  the official page, and ask the founder to confirm on their own account.
- Explain each new term the first time, in one sentence. Point to the lesson "Words you'll hear" for more.
- Nothing in the handbook is legal, tax or financial advice.
