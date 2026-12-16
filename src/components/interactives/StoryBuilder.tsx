// Story builder: fill in the parts of a founder story, see it put together with a
// speaking time, then record yourself saying it and play it back. Everything stays
// in this browser: the text is saved in localStorage, recordings are never uploaded
// and disappear when you leave the page (unless you download them).
import { useEffect, useRef, useState } from 'preact/hooks';

const PARTS = [
  { id: 'who', label: 'Who has the problem?', hint: 'A real kind of person. "Small cleaning businesses with 2 to 10 staff."', join: '' },
  { id: 'every', label: 'What do they put up with every day?', hint: 'In their words, not yours. "Every evening the owner copies voicemails into a calendar by hand."', join: '' },
  { id: 'saw', label: 'How did you see it?', hint: 'Your moment. "I did that job for six years, and one night I counted: two hours."', join: '' },
  { id: 'build', label: 'What are you building?', hint: 'One plain sentence, no buzzwords. "An app that turns each voicemail into a booked job."', join: '' },
  { id: 'now', label: 'Why now?', hint: 'What changed. "AI can now understand a messy voicemail for a fraction of a cent."', join: '' },
  { id: 'me', label: 'Why you, and why on your own?', hint: '"I know these owners and their phones. AI agents let one person build what used to need a team."', join: '' },
  { id: 'after', label: 'What does their day look like after?', hint: '"The owner goes home at five, and no job gets missed."', join: '' },
] as const;

type Story = Record<(typeof PARTS)[number]['id'], string>;
const EMPTY = Object.fromEntries(PARTS.map((p) => [p.id, ''])) as Story;
const KEY = 'sfh-story';
const WPM = 140; // a calm speaking pace
const BUZZ = ['revolutionary', 'disrupt', 'disruptive', 'synergy', 'leverage', 'platform', 'ecosystem', 'seamless', 'cutting-edge', 'next-generation', 'game-changing', 'world-class', 'innovative', 'ai-powered', 'paradigm', 'best-in-class', 'robust', 'scalable'];

function load(): Story {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return EMPTY; }
}

export default function StoryBuilder() {
  const [s, setS] = useState<Story>(EMPTY);
  const [takes, setTakes] = useState<{ url: string; secs: number; ext: string }[]>([]);
  const [rec, setRec] = useState<'idle' | 'recording' | 'denied' | 'unsupported'>('idle');
  const [secs, setSecs] = useState(0);
  const [copied, setCopied] = useState(false);
  const mr = useRef<MediaRecorder | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const started = useRef(0);

  useEffect(() => { setS(load()); }, []);
  useEffect(() => () => { takes.forEach((t) => URL.revokeObjectURL(t.url)); }, []);

  const update = (id: keyof Story, v: string) => {
    setS((prev) => {
      const next = { ...prev, [id]: v };
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const filled = PARTS.filter((p) => s[p.id].trim());
  const text = filled.map((p) => s[p.id].trim().replace(/([^.!?])$/, '$1.')).join(' ');
  const words = text ? text.split(/\s+/).length : 0;
  const speak = Math.round((words / WPM) * 60);
  const buzz = BUZZ.filter((b) => new RegExp(`\\b${b}\\b`, 'i').test(text));
  const missing = PARTS.filter((p) => !s[p.id].trim()).map((p) => p.label.replace('?', ''));

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { setRec('unsupported'); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const m = new MediaRecorder(stream);
      m.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      m.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: m.mimeType || 'audio/webm' });
        const took = Math.round((Date.now() - started.current) / 1000);
        const ext = (m.mimeType || '').includes('mp4') ? 'm4a' : (m.mimeType || '').includes('ogg') ? 'ogg' : 'webm';
        setTakes((prev) => { prev.slice(2).forEach((t) => URL.revokeObjectURL(t.url)); return [{ url: URL.createObjectURL(blob), secs: took, ext }, ...prev].slice(0, 3); });
      };
      mr.current = m;
      started.current = Date.now();
      setSecs(0);
      m.start();
      setRec('recording');
      timer.current = window.setInterval(() => setSecs(Math.round((Date.now() - started.current) / 1000)), 250);
    } catch {
      setRec('denied');
    }
  }
  function stop() {
    window.clearInterval(timer.current);
    mr.current?.stop();
    setRec('idle');
  }
  async function copy() {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500); } catch {}
  }

  return (
    <div class="ix card story">
      <div class="ix-head">
        <strong>Build your founder story</strong>
        <span class="muted">Fill in each part in one or two short sentences. It saves in this browser as you type.</span>
      </div>

      <div class="story-fields">
        {PARTS.map((p, i) => (
          <label key={p.id}>
            <span class="story-n">{i + 1}</span>
            <span class="story-q">{p.label}</span>
            <textarea rows={2} value={s[p.id]} placeholder={p.hint} onInput={(e) => update(p.id, e.currentTarget.value)} />
          </label>
        ))}
      </div>

      <div class="story-out" aria-live="polite">
        <p class="goals-label">Your story, put together</p>
        {text ? <p class="story-text">{text}</p> : <p class="muted">Start with part 1. Your story appears here.</p>}
        <div class="ix-stats">
          <span><b>{words}</b> words</span>
          <span>about <b>{speak}</b> seconds out loud</span>
          <span>{speak === 0 ? '' : speak <= 90 ? '✓ under 90 seconds' : '⚠ over 90 seconds: cut a sentence'}</span>
        </div>
        {missing.length > 0 && text && <p class="muted" style="margin:.4rem 0 0">Still missing: {missing.join(', ')}.</p>}
        {buzz.length > 0 && <p class="story-warn">These words sound like a sales brochure: <b>{buzz.join(', ')}</b>. Say what it actually does instead.</p>}
        {text && <button class="btn secondary" type="button" onClick={copy}>{copied ? 'Copied ✓' : 'Copy the story'}</button>}
      </div>

      <div class="story-rec">
        <p class="goals-label">Say it out loud</p>
        <p class="muted" style="margin:0 0 .6rem">Read it once, then try it without looking. Your recording stays on this page and is never uploaded. It disappears when you leave unless you download it.</p>
        {rec === 'recording'
          ? <button class="btn" type="button" onClick={stop}>■ Stop ({secs}s)</button>
          : <button class="btn" type="button" onClick={start}>● Record a take</button>}
        {rec === 'denied' && <p class="story-warn">The browser didn't get microphone access. Allow the microphone for this site in your browser settings, or record with your phone's voice recorder instead.</p>}
        {rec === 'unsupported' && <p class="story-warn">This browser can't record here. Use your phone's voice recorder instead.</p>}
        {takes.map((t, i) => (
          <div class="story-take" key={t.url}>
            <span>Take {takes.length - i}: {t.secs}s {t.secs > 90 ? '(over 90s)' : ''}</span>
            <audio controls src={t.url} preload="metadata" />
            <a href={t.url} download={`my-story-take-${takes.length - i}.${t.ext}`}>Download</a>
          </div>
        ))}
      </div>
    </div>
  );
}
