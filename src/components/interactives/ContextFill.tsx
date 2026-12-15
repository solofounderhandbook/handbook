// Teaches how rules, history, files and tool results compete for a limited context window.
import { useState } from 'preact/hooks';

const INITIAL = { rules: 2000, history: 6000, files: 4000, tools: 2000 };
type Contents = typeof INITIAL;
const PARTS: { key: keyof Contents; label: string }[] = [
  { key: 'rules', label: 'System prompt and rules' },
  { key: 'history', label: 'Conversation history' },
  { key: 'files', label: 'Files the agent read' },
  { key: 'tools', label: 'Tool results' },
];
const count = (n: number) => n.toLocaleString('en-US');

export default function ContextFill() {
  const [capacity, setCapacity] = useState(32000);
  const [contents, setContents] = useState<Contents>({ ...INITIAL });
  const [notice, setNotice] = useState('Add some work to fill the window.');
  const total = Object.values(contents).reduce((sum, n) => sum + n, 0);

  function fit(next: Contents, limit: number) {
    const messages: string[] = [];
    let used = Object.values(next).reduce((sum, n) => sum + n, 0);
    if (used > limit * 0.8 && next.history > 1000) {
      const saved = next.history - 1000;
      next.history = 1000;
      used -= saved;
      messages.push(`Compacting: older history gets summarized. History shrank to a 1,000-token summary, freeing ${count(saved)} tokens.`);
    } else if (used > limit * 0.8) {
      messages.push('Over 80% full. History is already a short summary, so there is little left to compact.');
    }
    // Keep the display within its capacity and explicitly account for omitted content.
    const overflow = Math.max(0, used - limit);
    let remaining = overflow;
    for (const key of ['files', 'tools', 'history'] as const) {
      const removed = Math.min(next[key], remaining);
      next[key] -= removed;
      remaining -= removed;
    }
    if (overflow) messages.push(`Window full: ${count(overflow)} tokens were left out, from files first, then tool results if needed.`);
    setContents(next);
    setNotice(messages.join(' ') || 'Added to the window. There is still room.');
  }

  function add(key: 'files' | 'tools' | 'history', amount: number) {
    fit({ ...contents, [key]: contents[key] + amount }, capacity);
  }

  return (
    <div class="ix card ix-extra">
      <div class="ix-head">
        <strong>What fills the context window</strong>
        <span class="muted">The context window is the text a model can see at once. Tokens are small pieces of text.</span>
      </div>
      <div class="ix-controls">
        <label>Window size (tokens)
          <select value={capacity} onChange={(e) => {
            const limit = +e.currentTarget.value;
            setCapacity(limit);
            fit({ ...contents }, limit);
          }}>
            <option value={32000}>32k (32,000)</option>
            <option value={128000}>128k (128,000)</option>
            <option value={200000}>200k (200,000)</option>
            <option value={1000000}>1M (1,000,000)</option>
          </select>
        </label>
      </div>
      <div class="cf-bar" aria-hidden="true">
        {PARTS.map(({ key }) => <span key={key} class={`cf-${key}`} style={{ width: `${contents[key] / capacity * 100}%` }} />)}
      </div>
      <div class="ix-row">
        <button type="button" class="chip-btn" onClick={() => add('files', 15000)}>Read a big file (+15k)</button>
        <button type="button" class="chip-btn" onClick={() => add('tools', 8000)}>Run tests, paste output (+8k)</button>
        <button type="button" class="chip-btn" onClick={() => add('history', 5000)}>Chat for a while (+5k)</button>
        <button type="button" class="chip-btn" onClick={() => { setContents({ ...INITIAL }); setNotice('Reset to the starting text.'); }}>Reset</button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <p class="ix-note"><b>{count(total)} / {count(capacity)} tokens ({(total / capacity * 100).toFixed(1)}%)</b>. Free: {count(capacity - total)} tokens.</p>
        <div class="ix-stats cf-legend">
          {PARTS.map(({ key, label }) => <span key={key}><i class={`cf-swatch cf-${key}`} aria-hidden="true" />{label}: <b>{count(contents[key])}</b></span>)}
        </div>
        <p class="ix-note">{notice}</p>
      </div>
      <p class="muted ix-note">The model only sees what is in the window; a summary can lose details from older history.</p>
      <p class="muted ix-note">These are teaching sizes, not product limits. This demo summarizes history above 80% and leaves out file text first if it still cannot fit. Real tools handle full windows differently and also need room for the reply. Reset keeps your chosen window size.</p>
    </div>
  );
}
