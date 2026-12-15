// Next-token prediction and temperature.
// The scores below are made up for teaching (a real model scores ~200,000 tokens),
// but the math is the real math: softmax with temperature, then top-p, then a random pick.
import { useMemo, useState } from 'preact/hooks';

type Prompt = { text: string; options: [string, number][] };

const PROMPTS: Prompt[] = [
  {
    text: 'The best first step for a solo founder is to',
    options: [
      [' talk', 3.2], [' write', 2.6], [' build', 2.4], [' find', 2.1], [' pick', 1.6],
      [' validate', 1.5], [' sleep', 0.4], [' panic', 0.1], [' juggle', -0.8], [' moonwalk', -2.0],
    ],
  },
  {
    text: 'Paris is the capital of',
    options: [
      [' France', 7.5], [' fashion', 3.0], [' the', 2.6], [' romance', 1.8], [' Europe', 1.2],
      [' Texas', 0.2], [' cheese', -0.5], [' Mars', -2.5],
    ],
  },
];

function probs(scores: number[], temperature: number) {
  const t = Math.max(temperature, 0.01);
  const max = Math.max(...scores);
  const exps = scores.map((s) => Math.exp((s - max) / t));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

export default function NextToken() {
  const [pi, setPi] = useState(0);
  const [temp, setTemp] = useState(1);
  const [topP, setTopP] = useState(1);
  const [samples, setSamples] = useState<string[]>([]);
  const prompt = PROMPTS[pi];

  const rows = useMemo(() => {
    const p = probs(prompt.options.map((o) => o[1]), temp);
    const sorted = prompt.options.map((o, i) => ({ token: o[0], p: p[i] })).sort((a, b) => b.p - a.p);
    let cum = 0;
    return sorted.map((r) => {
      const inNucleus = cum < topP;
      cum += r.p;
      return { ...r, kept: inNucleus };
    });
  }, [prompt, temp, topP]);

  function sample() {
    const kept = rows.filter((r) => r.kept);
    const total = kept.reduce((a, r) => a + r.p, 0);
    const out: string[] = [];
    for (let n = 0; n < 10; n++) {
      let x = Math.random() * total;
      const pick = kept.find((r) => (x -= r.p) <= 0) ?? kept[kept.length - 1];
      out.push(pick.token.trim());
    }
    setSamples(out);
  }

  return (
    <div class="ix card">
      <div class="ix-head">
        <strong>Try it: what comes next?</strong>
        <span class="muted">A model gives every possible next token a probability, then picks one.</span>
      </div>
      <div class="ix-row">
        {PROMPTS.map((p, i) => (
          <button type="button" class={`chip-btn ${i === pi ? 'on' : ''}`} onClick={() => { setPi(i); setSamples([]); }}>
            {p.text}…
          </button>
        ))}
      </div>
      <p class="nt-prompt">“{prompt.text} <span class="nt-blank">___</span>”</p>
      <div class="ix-controls">
        <label>
          Temperature <b>{temp.toFixed(1)}</b>
          <input type="range" min="0" max="2" step="0.1" value={temp} onInput={(e) => setTemp(+(e.target as HTMLInputElement).value)} />
        </label>
        <label>
          Top-p <b>{topP.toFixed(2)}</b>
          <input type="range" min="0.1" max="1" step="0.05" value={topP} onInput={(e) => setTopP(+(e.target as HTMLInputElement).value)} />
        </label>
      </div>
      <div class="nt-bars">
        {rows.map((r) => (
          <div class={`nt-bar ${r.kept ? '' : 'cut'}`}>
            <span class="nt-tok">{r.token.trim()}</span>
            <span class="nt-track"><span class="nt-fill" style={{ width: `${(r.p * 100).toFixed(1)}%` }} /></span>
            <span class="nt-p">{(r.p * 100).toFixed(1)}%</span>
          </div>
        ))}
      </div>
      <div class="ix-row" style="align-items:center">
        <button class="btn" type="button" onClick={sample}>Pick 10 times</button>
        {samples.length > 0 && <span aria-live="polite">{samples.join(', ')}</span>}
      </div>
      <p class="muted ix-note">
        Low temperature: the top choice wins almost every time (good for facts and code). High temperature: unlikely words get a real chance (more variety, more mistakes). Top-p cuts off the long tail: grayed-out tokens can't be picked. These scores are illustrative; a real model scores around 200,000 possible tokens at every step.
      </p>
    </div>
  );
}
