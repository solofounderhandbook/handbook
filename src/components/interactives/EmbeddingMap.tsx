// Embeddings map: sentences placed by meaning. Click one to see its closest neighbors.
// Positions and vectors are precomputed (scripts/build-embeddings.mjs). Typing your own
// sentence loads the same small open model in your browser, only after you click.
// Loaded from a CDN only when the reader clicks: the bundled engine is too large for Cloudflare Pages.
// The model files come from Hugging Face, pinned to one exact version (a commit),
// so they can't change under us. The engine itself is bundled with the site.
const MODEL_REVISION = '751bff37182d3f1213fa05d7196b954e230abad9';
import { useMemo, useState } from 'preact/hooks';
import data from '../../data/embeddings.json';

type Item = { group: string; text: string; x: number; y: number; v: number[] };
const ITEMS = data.items as Item[];
const GROUP_COLOR: Record<string, string> = {
  money: '#e0a800', pets: '#1f8a57', code: '#2f6fd6', food: '#b4451f', travel: '#7b4bd6', you: '#ff4fa3',
};

const cos = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);

export default function EmbeddingMap({ mode = 'explore' }: { mode?: 'explore' | 'search' }) {
  const [sel, setSel] = useState<number | null>(null);
  const [query, setQuery] = useState('');
  const [qv, setQv] = useState<number[] | null>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [embedder, setEmbedder] = useState<any>(null);

  const xs = ITEMS.map((i) => i.x), ys = ITEMS.map((i) => i.y);
  const pad = 0.15;
  const [minX, maxX, minY, maxY] = [Math.min(...xs) - pad, Math.max(...xs) + pad, Math.min(...ys) - pad, Math.max(...ys) + pad];
  const W = 640, H = 400;
  const sx = (x: number) => ((x - minX) / (maxX - minX)) * W;
  const sy = (y: number) => H - ((y - minY) / (maxY - minY)) * H;

  const focus = qv ?? (sel !== null ? ITEMS[sel].v : null);
  const ranked = useMemo(() => {
    if (!focus) return [];
    return ITEMS.map((it, i) => ({ i, s: cos(focus, it.v) }))
      .filter((r) => qv || r.i !== sel)
      .sort((a, b) => b.s - a.s)
      .slice(0, 3);
  }, [focus, sel, qv]);

  // Place the user's sentence near its closest matches (weighted by similarity).
  const qpos = useMemo(() => {
    if (!qv || !ranked.length) return null;
    const w = ranked.map((r) => Math.max(r.s, 0.01) ** 3);
    const t = w.reduce((a, b) => a + b, 0);
    return {
      x: ranked.reduce((a, r, k) => a + ITEMS[r.i].x * w[k], 0) / t,
      y: ranked.reduce((a, r, k) => a + ITEMS[r.i].y * w[k], 0) / t,
    };
  }, [qv, ranked]);

  async function loadModel() {
    setStatus('loading');
    try {
      const { pipeline, env } = await import('@huggingface/transformers');
      // Use the CPU runtime copied to our own site (scripts/copy-ort.mjs), one thread.
      env.backends.onnx.wasm.wasmPaths = '/vendor/ort/';
      env.backends.onnx.wasm.numThreads = 1;
      const e = await pipeline('feature-extraction', data.model, { dtype: 'q8', device: 'wasm', revision: MODEL_REVISION });
      setEmbedder(() => e);
      setStatus('ready');
    } catch {
      setStatus('error');
    }
  }

  async function runQuery(e: Event) {
    e.preventDefault();
    if (!embedder || !query.trim()) return;
    const out = await embedder(query, { pooling: 'mean', normalize: true });
    setSel(null);
    setQv(Array.from(out.data as Float32Array));
  }

  const near = new Set(ranked.map((r) => r.i));

  return (
    <div class="ix card">
      <div class="ix-head">
        <strong>{mode === 'search' ? 'Try it: search by meaning' : 'Try it: the embeddings map'}</strong>
        <span class="muted">
          {mode === 'search'
            ? 'Ask a question. The closest sentences by meaning are what a RAG system would hand to the model.'
            : 'Each dot is a sentence, placed by meaning. Click one to see its nearest neighbors.'}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} class="emb-svg" role="img" aria-label="Map of sentences placed by meaning">
        {ranked.map((r) => {
          const from = qpos ?? (sel !== null ? ITEMS[sel] : null);
          return from ? <line x1={sx(from.x)} y1={sy(from.y)} x2={sx(ITEMS[r.i].x)} y2={sy(ITEMS[r.i].y)} class="emb-link" /> : null;
        })}
        {ITEMS.map((it, i) => (
          <g class="emb-pt" onClick={() => { setQv(null); setSel(i === sel ? null : i); }} tabIndex={0}
            onKeyDown={(e) => { if ((e as KeyboardEvent).key === 'Enter') { setQv(null); setSel(i); } }}>
            <circle cx={sx(it.x)} cy={sy(it.y)} r={i === sel ? 9 : near.has(i) ? 8 : 6} fill={GROUP_COLOR[it.group]}
              opacity={focus && i !== sel && !near.has(i) ? 0.35 : 1} />
            <title>{it.text}</title>
          </g>
        ))}
        {qpos && <circle cx={sx(qpos.x)} cy={sy(qpos.y)} r={10} fill={GROUP_COLOR.you} stroke="#fff" stroke-width="2" />}
      </svg>
      <div class="ix-row emb-legend">
        {Object.entries(GROUP_COLOR).filter(([g]) => g !== 'you').map(([g, c]) => (
          <span><span class="dot" style={{ background: c }} /> {g}</span>
        ))}
        {qv && <span><span class="dot" style={{ background: GROUP_COLOR.you }} /> your sentence</span>}
      </div>

      {(sel !== null || qv) && (
        <div class="emb-result" aria-live="polite">
          <p style="margin:.2rem 0"><b>{qv ? `“${query}”` : `“${ITEMS[sel!].text}”`}</b> is closest to:</p>
          <ol>
            {ranked.map((r) => (
              <li>{ITEMS[r.i].text} <span class="muted">({Math.round(r.s * 100)}% similar)</span></li>
            ))}
          </ol>
        </div>
      )}

      <div class="emb-query">
        {status === 'idle' && (
          <button class="btn secondary" type="button" onClick={loadModel}>
            Try your own sentence (downloads a 23 MB model from Hugging Face)
          </button>
        )}
        {status === 'loading' && <p class="muted">Loading the model in your browser… the first time takes a few seconds.</p>}
        {status === 'error' && <p class="ix-error">The model couldn't load. Check your connection; the map above still works.</p>}
        {status === 'ready' && (
          <form onSubmit={runQuery} class="ix-row">
            <input type="text" value={query} placeholder="e.g. Is there a free trial?" aria-label="Your sentence"
              onInput={(e) => setQuery((e.target as HTMLInputElement).value)} />
            <button class="btn" type="submit">Place it</button>
          </form>
        )}
      </div>
      <p class="muted ix-note">
        The model ({data.model}) turns each sentence into 384 numbers. Sentences with similar meaning get similar numbers, even with no words in common. The map squeezes 384 dimensions into 2, so treat positions as a rough picture and the similarity scores as the real thing.
      </p>
    </div>
  );
}
