# The Solo Founder Handbook

**AI engineering for people who've never shipped software.**

A free, interactive course from [Patois Labs](https://patoislabs.com) for non-technical solo founders who want to build and launch a product with AI coding agents. Every lesson starts with a real story from building a company alone, then teaches the principle behind it.

- **For people:** [solofounderhandbook.com](https://solofounderhandbook.com): choose your path, click through lessons step by step, play with interactive models, and check yourself with quick quizzes. No account needed.
- **For coding agents:** point Claude Code, Codex, Antigravity or any agent at [`/llms.txt`](https://solofounderhandbook.com/llms.txt) or this repo's [`agent/`](agent/) folder. It will interview the founder, help them make setup decisions, and write those decisions into their project.

## What's inside

| Part | Covers |
|---|---|
| 0. Start here | How the handbook works; trust, but verify |
| 1. Your setup | Coding agents, tools, plans and costs, your computer, Git, stacks, CI/CD, free tiers, hardware, local AI |
| 2. AI engineering | Kinds of AI, how LLMs work, agentic loops, tools and MCP, RAG, agents in your product, evals |
| 3. Build | The vision prompt, your first proof of concept, running locally, testing, what not to build, open source first |
| 4. Security | Security basics, protecting your API bill |
| 5. Ship | Hosting, voice and AI APIs, domains and email, app stores, startup programs |
| 6. Business | Forming a company, licenses, pricing, after launch, the Bitter Lesson |

The worked example, **Ask my docs**, is built lesson by lesson in its own repo.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/, plus the search index
```

## Status

Early and private. Lessons marked **Outline** are planned; **Draft** lessons are written and waiting for review.

© 2026 Patois Labs, LLC.

| What | License |
|---|---|
| Lessons, stories, quizzes and news (`src/content/`), and the text of the website and `/llms*.txt` | [CC BY 4.0](LICENSE-CONTENT.md): reuse freely, with credit |
| Code, the `agent/` folder, templates, skills and prompts | [Apache 2.0](LICENSE) |
| The names and the Patois Labs logo | Not licensed: see [TRADEMARKS.md](TRADEMARKS.md) |

Outside videos and articles belong to their creators; we only link to them. Not legal, tax or financial advice.
