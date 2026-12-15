// "Can my machine run this model?" A rough calculator for local AI.
// Memory: weights (parameters x bits / 8) + working memory for the context (KV cache) + overhead.
// Speed: generating text is mostly limited by memory bandwidth, so
// tokens/second is roughly bandwidth / bytes read per token (the active weights).
// These are estimates to build intuition, not benchmarks.
import { useMemo, useState } from 'preact/hooks';

const HARDWARE = [
  { id: 'laptop', label: 'Typical laptop (16 GB, integrated graphics)', memGB: 10, bwGBs: 100 },
  { id: 'm5max', label: 'Mac Studio, M5 Max (128 GB)', memGB: 110, bwGBs: 614 },
  { id: 'strix', label: 'Strix Halo mini PC (128 GB)', memGB: 110, bwGBs: 256 },
  { id: 'spark', label: 'NVIDIA DGX Spark (128 GB)', memGB: 115, bwGBs: 273 },
  { id: 'studio', label: 'Mac Studio, M5 Ultra (512 GB)', memGB: 480, bwGBs: 1200 },
  { id: '3090', label: 'RTX 3090 graphics card (24 GB)', memGB: 23, bwGBs: 936 },
  { id: '5090', label: 'RTX 5090 graphics card (32 GB)', memGB: 31, bwGBs: 1792 },
];

const MODELS = [
  { id: 's', label: 'Small: 8B parameters', total: 8, active: 8 },
  { id: 'm', label: 'Medium: 27B parameters', total: 27, active: 27 },
  { id: 'l', label: 'Large: 70B parameters', total: 70, active: 70 },
  { id: 'moe30', label: 'Mixture of experts: 30B total, 3B active', total: 30, active: 3 },
  { id: 'moe120', label: 'Mixture of experts: 120B total, 5B active', total: 120, active: 5 },
];

const QUANTS = [
  { bits: 4, label: '4-bit (common for local use)' },
  { bits: 8, label: '8-bit (near full quality)' },
  { bits: 16, label: '16-bit (full size)' },
];

export default function ModelFit() {
  const [hw, setHw] = useState('strix');
  const [model, setModel] = useState('m');
  const [bits, setBits] = useState(4);
  const [ctx, setCtx] = useState(32000);

  const r = useMemo(() => {
    const h = HARDWARE.find((x) => x.id === hw)!;
    const m = MODELS.find((x) => x.id === model)!;
    const weightsGB = (m.total * bits) / 8 * 1.08;
    const kvGB = (ctx * 45 * Math.sqrt(m.total) * 1000) / 1e9; // rough KV cache size
    const totalGB = weightsGB + kvGB + 1.5;
    const fits = totalGB <= h.memGB;
    const activeGB = (m.active * bits) / 8;
    const tps = (h.bwGBs / activeGB) * 0.6;
    return { h, m, weightsGB, kvGB, totalGB, fits, tps };
  }, [hw, model, bits, ctx]);

  const speedWord = r.tps >= 40 ? 'fast: feels like a chat app' : r.tps >= 15 ? 'comfortable to read along' : r.tps >= 6 ? 'slow but usable for background jobs' : 'very slow: fine for overnight batch work only';

  return (
    <div class="ix card">
      <div class="ix-head">
        <strong>Try it: can my machine run this model?</strong>
        <span class="muted">A rough estimate of memory and speed.</span>
      </div>
      <div class="ix-controls">
        <label>Machine
          <select value={hw} onChange={(e) => setHw((e.target as HTMLSelectElement).value)}>
            {HARDWARE.map((h) => <option value={h.id}>{h.label}</option>)}
          </select>
        </label>
        <label>Model size
          <select value={model} onChange={(e) => setModel((e.target as HTMLSelectElement).value)}>
            {MODELS.map((m) => <option value={m.id}>{m.label}</option>)}
          </select>
        </label>
        <label>Compression (quantization)
          <select value={bits} onChange={(e) => setBits(+(e.target as HTMLSelectElement).value)}>
            {QUANTS.map((q) => <option value={q.bits}>{q.label}</option>)}
          </select>
        </label>
        <label>Context: <b>{ctx.toLocaleString()}</b> tokens
          <input type="range" min="4000" max="264000" step="4000" value={ctx} onInput={(e) => setCtx(+(e.target as HTMLInputElement).value)} />
        </label>
      </div>

      <div class="fit-bar" aria-hidden="true">
        <span class="fit-w" style={{ width: `${Math.min(100, (r.weightsGB / r.h.memGB) * 100)}%` }} />
        <span class="fit-k" style={{ width: `${Math.min(100, (r.kvGB / r.h.memGB) * 100)}%` }} />
      </div>
      <div class="ix-stats" aria-live="polite">
        <span>Model weights: <b>{r.weightsGB.toFixed(0)} GB</b></span>
        <span>Context memory: <b>{r.kvGB.toFixed(1)} GB</b></span>
        <span>Available: <b>{r.h.memGB} GB</b></span>
      </div>
      <p class={`fit-verdict ${r.fits ? 'ok' : 'no'}`}>
        {r.fits
          ? `Fits. Expect roughly ${Math.round(r.tps)} tokens per second: ${speedWord}.`
          : `Does not fit: it needs about ${Math.ceil(r.totalGB)} GB. Try a smaller model, stronger compression or a shorter context.`}
      </p>
      <p class="muted ix-note">
        Rule of thumb: memory decides <i>whether</i> a model runs; memory bandwidth decides <i>how fast</i>. Mixture-of-experts models only read their active part for each token, which is why they can be big and still quick. Real speeds vary with software, settings and prompt length. Hardware figures are approximate published specs; check current ones before you buy.
      </p>
    </div>
  );
}
