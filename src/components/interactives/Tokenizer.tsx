// Tokenizer playground: type text and see how a real tokenizer splits it.
// Uses OpenAI's o200k tokenizer (gpt-tokenizer), loaded only when this widget appears.
// Other models (Claude, Gemini, Llama) use different tokenizers, so exact counts differ, but the idea is the same.
import { useEffect, useMemo, useState } from 'preact/hooks';

type Enc = { encode: (s: string) => number[]; decode: (t: number[]) => string };

const SAMPLES: { label: string; text: string }[] = [
  { label: 'English', text: 'Ask my docs answers questions about your own documents.' },
  { label: 'Spanish', text: 'Ask my docs responde preguntas sobre tus propios documentos.' },
  { label: 'Kannada', text: 'ನಿಮ್ಮ ಸ್ವಂತ ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸುತ್ತದೆ.' },
  { label: 'Code', text: 'def answer(question):\n    return search(question)[0]' },
  { label: 'Odd words', text: 'Supercalifragilistic tokenization of Patois Labs URLs: solofounderhandbook.com' },
];

const COLORS = ['#2f6fd6', '#e0a800', '#1f8a57', '#b4451f', '#7b4bd6', '#0a8a8a'];

export default function Tokenizer() {
  const [enc, setEnc] = useState<Enc | null>(null);
  const [error, setError] = useState('');
  const [text, setText] = useState(SAMPLES[0].text);
  const [showIds, setShowIds] = useState(false);

  useEffect(() => {
    import('gpt-tokenizer/encoding/o200k_base')
      .then((m) => setEnc({ encode: m.encode, decode: m.decode }))
      .catch(() => setError('The tokenizer could not load. Check your connection and reload the page.'));
  }, []);

  const tokens = useMemo(() => (enc ? enc.encode(text) : []), [enc, text]);
  const pieces = useMemo(() => (enc ? tokens.map((t) => enc.decode([t])) : []), [enc, tokens]);
  const chars = [...text].length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div class="ix card">
      <div class="ix-head">
        <strong>Try it: the tokenizer</strong>
        <span class="muted">Type anything. Every colored block is one token.</span>
      </div>
      <div class="ix-row">
        {SAMPLES.map((s) => (
          <button type="button" class={`chip-btn ${text === s.text ? 'on' : ''}`} onClick={() => setText(s.text)}>
            {s.label}
          </button>
        ))}
      </div>
      <textarea
        aria-label="Text to tokenize"
        rows={3}
        value={text}
        onInput={(e) => setText((e.target as HTMLTextAreaElement).value)}
      />
      {error && <p class="ix-error">{error}</p>}
      {!enc && !error && <p class="muted">Loading the tokenizer…</p>}
      {enc && (
        <>
          <div class="ix-stats" aria-live="polite">
            <span><b>{tokens.length}</b> tokens</span>
            <span><b>{chars}</b> characters</span>
            <span><b>{words}</b> words</span>
            <span><b>{tokens.length ? (chars / tokens.length).toFixed(1) : '0'}</b> characters per token</span>
          </div>
          <div class="tok-out" aria-label="Tokens">
            {pieces.map((p, i) => (
              <span class="tok" style={{ background: COLORS[i % COLORS.length] + '33', borderColor: COLORS[i % COLORS.length] }} title={`Token ${tokens[i]}`}>
                {showIds ? tokens[i] : p.replace(/ /g, '·').replace(/\n/g, '↵')}
              </span>
            ))}
          </div>
          <label class="muted" style="font-size:.9rem">
            <input type="checkbox" checked={showIds} onChange={() => setShowIds(!showIds)} /> Show token numbers (what the model actually sees)
          </label>
        </>
      )}
      <p class="muted ix-note">
        A dot (·) is a space. This is OpenAI's tokenizer; Claude, Gemini and open models each use their own, so exact counts differ. Try the Kannada sample: the same meaning takes more tokens than in English, and older tokenizers were far worse.
      </p>
    </div>
  );
}
