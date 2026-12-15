# Testing playbook

_Your agent follows this every time you say "start testing". Change it as the product grows._

## Before testing
- Pull the latest code and start the app locally (command: `...`).
- Use test data only: never real customer data.

## What to test, in order
1. **The core flow:** (for example: upload a document, ask a question, get an answer with a source)
2. **Edge cases:** empty input, very long input, wrong file type, no internet
3. **On each screen size:** phone, tablet, desktop (web apps)

## How to test
- Use a browser-driving tool (Playwright, Claude in Chrome or similar) to click through each flow like a real user.
- Take a screenshot of anything that looks wrong.

## When something is wrong
1. File a GitHub issue: what you did, what you expected, what happened, screenshot.
2. Diagnose the cause and write it in the issue.
3. Fix it on a branch, re-test the flow, and link the fix to the issue.
4. Close the issue only after the re-test passes.

## Done when
- Every flow above passes, and no open issue is labeled `bug` and `blocker`.
