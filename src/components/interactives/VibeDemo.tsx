// Vibe coding demo: a pretend coding-agent session you step through.
// The prompt types itself, then the agent's replies appear one step at a time, each with a note
// on what the founder should notice. Scripted: no AI runs here.
import { useEffect, useRef, useState } from 'preact/hooks';

type Line = { who: 'you' | 'agent' | 'tool'; text: string };
type Step = { lines: Line[]; note: string };

const PROMPT = `I want to build "Ask my docs": a small web app where I upload my business documents (PDF or Word)
and ask questions in plain English. Each answer must quote the document it came from, and say
"I don't know" when the documents don't cover it. Just me for now, on my laptop, made-up documents only.
No login, no payments. Before you write any code, ask me the questions you need answered.`;

const STEPS: Step[] = [
  { lines: [{ who: 'you', text: PROMPT }],
    note: 'The first prompt says what it is, who it is for, the exact result, the limits (no login, no payments, made-up data) and asks for questions first.' },
  { lines: [{ who: 'agent', text: 'A few questions before I start:\n1. Roughly how many documents, and how long?\n2. Is it OK to send document text to an AI API, or must it stay on your laptop?\n3. Do you have a preference for the language? If not, I suggest Python, because the AI libraries are there.' }],
    note: 'Good agents ask before building. Answer what you know. For the rest, say "you decide, and tell me why".' },
  { lines: [{ who: 'you', text: '1. About 20, a few pages each. 2. The API is fine for made-up docs. 3. You decide.' }],
    note: 'Short answers are fine. "You decide" is a real answer, as long as the agent explains its choice.' },
  { lines: [{ who: 'agent', text: 'Plan:\n1. Set up the project and a test folder of 5 made-up documents.\n2. Read the documents and split them into chunks.\n3. Search by meaning and answer with a quote and the file name.\n4. A simple page: upload, ask, see the answer.\n5. Evals: 10 questions with known answers, including 3 the documents cannot answer.\nOK to start with step 1?' }],
    note: 'Ask for a plan before code. Check it matches your vision. Notice that evals are in the plan from the start.' },
  { lines: [{ who: 'you', text: 'Yes. Go step by step and stop after each one so I can check.' }],
    note: 'Small steps you can check beat one giant run you cannot.' },
  { lines: [{ who: 'tool', text: 'created  ask-my-docs/app.py\ncreated  ask-my-docs/test-docs/ (5 files)\nran      python -m pytest   (3 passed)' }, { who: 'agent', text: 'Step 1 and 2 are done. Run `python app.py` and open http://localhost:8000 to see the empty page.' }],
    note: 'Do the check it asks for. Open the page yourself. If it does not work, paste the error back to the agent.' },
  { lines: [{ who: 'you', text: 'It works. Commit this, then do step 3.' }],
    note: 'Commit at every point where things work, so you can always go back.' },
  { lines: [{ who: 'tool', text: 'ran      python evals.py\n         8 / 10 passed\n         FAIL  "What is the refund window?"  answered from general knowledge, no quote\n         FAIL  "Who is the CEO?"  should say "I don\'t know"' }, { who: 'agent', text: 'Two evals fail: the app answers even when the documents do not say. I will make it refuse unless it finds a supporting quote, then rerun the evals.' }],
    note: 'Evals turn "seems fine" into a number. Failures tell the agent exactly what to fix.' },
  { lines: [{ who: 'tool', text: 'ran      python evals.py\n         10 / 10 passed' }, { who: 'agent', text: 'All evals pass. Want me to commit and write a short README on how to run it?' }],
    note: 'Done means the evals pass, not that the agent says it is done. Then commit, and start a fresh session for the next feature.' },
];

export default function VibeDemo() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (step !== 0 || reduce) { setTyped(PROMPT.length); return; }
    setTyped(0);
    timer.current = window.setInterval(() => {
      setTyped((t) => { if (t >= PROMPT.length) { window.clearInterval(timer.current); return t; } return t + 3; });
    }, 16);
    return () => window.clearInterval(timer.current);
  }, [step]);

  const shown = STEPS.slice(0, step + 1);
  const last = step === STEPS.length - 1;

  return (
    <div class="ix card">
      <div class="ix-head">
        <strong>Try it: watch a vibe coding session</strong>
        <span class="muted">A scripted example, step by step. Read the note under each step.</span>
      </div>
      <div class="vd-term" aria-live="polite">
        {shown.map((s, i) => s.lines.map((l) => (
          <div class={`vd-line vd-${l.who}`}>
            <span class="vd-who">{l.who === 'you' ? 'you ›' : l.who === 'agent' ? 'agent' : '$'}</span>
            <span class="vd-text">{i === 0 && l.who === 'you' ? PROMPT.slice(0, typed) : l.text}{i === 0 && typed < PROMPT.length ? <span class="vd-cursor">▌</span> : null}</span>
          </div>
        )))}
      </div>
      <p class="vd-note"><b>Notice:</b> {STEPS[step].note}</p>
      <div class="ix-row">
        <button class="btn secondary" type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</button>
        <button class="btn" type="button" onClick={() => setStep(last ? 0 : step + 1)}>{last ? 'Start over' : 'Next step'}</button>
        <span class="muted" style="align-self:center">Step {step + 1} of {STEPS.length}</span>
      </div>
    </div>
  );
}
