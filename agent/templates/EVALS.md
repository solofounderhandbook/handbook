# Evals

_How you know the AI parts of your product give the answers you need. Write these before you build the AI feature, then run them after every change to prompts, models or data._

## What good looks like
- **The task:** (for example: answer a question using only the uploaded documents)
- **A good answer:** (correct, cites its source, says "I don't know" when the documents don't say)
- **A bad answer:** (made-up facts, no source, answers from general knowledge)

## Golden set
_Questions with known good answers. Start with 10; grow to 50 as you find failures._

| # | Input | Expected | Check by |
|---|---|---|---|
| 1 | | | exact match / contains / model grader |

## How to run
- Command: `...`
- Pass mark: (for example: 9 of 10, and no made-up facts)

## Log
| Date | Change | Score | Notes |
|---|---|---|---|
