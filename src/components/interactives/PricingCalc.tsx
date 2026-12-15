// Teaches how usage costs and heavy customers change the margin on a monthly price.
import { useState } from 'preact/hooks';

export default function PricingCalc() {
  const [ai, setAi] = useState('0.01');
  const [actions, setActions] = useState('300');
  const [other, setOther] = useState('1');
  const [margin, setMargin] = useState('70');
  const [heavy, setHeavy] = useState('5');
  const valid = [ai, actions, other, margin, heavy].every((v) => v.trim() !== '' && Number.isFinite(+v))
    && +ai >= 0 && +actions >= 0 && +other >= 0 && +margin >= 0 && +margin < 100 && +heavy >= 1;
  const typical = +ai * +actions + +other;
  const heavyCost = +ai * +actions * +heavy + +other;
  const price = typical / (1 - +margin / 100);
  const heavyMargin = price > 0 ? (1 - heavyCost / price) * 100 : null;
  const usable = valid && [typical, heavyCost, price].every(Number.isFinite);
  const money = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const num = (value: string, set: (v: string) => void, step: number, min = 0, max?: number) => (
    <input type="number" min={min} max={max} step={step} value={value} onInput={(e) => set(e.currentTarget.value)} />
  );

  return (
    <div class="ix card ix-extra">
      <div class="ix-head">
        <strong>What should one customer pay?</strong>
        <span class="muted">Gross margin is the share of your price left after these costs.</span>
      </div>
      <div class="ix-controls">
        <label>AI cost per action ($){num(ai, setAi, 0.001)}</label>
        <label>Actions per customer per month{num(actions, setActions, 1)}</label>
        <label>Other cost per customer per month ($){num(other, setOther, 0.01)}</label>
        <label>Target gross margin (%){num(margin, setMargin, 1, 0, 99.99)}</label>
        <label>Heavy-user multiplier{num(heavy, setHeavy, 0.5, 1)}</label>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {usable ? <>
          <div class="ix-stats">
            <span>Typical cost: <b>{money(typical)}</b>/month</span>
            <span>Heavy cost: <b>{money(heavyCost)}</b>/month</span>
            <span>Target price: <b>{money(price)}</b>/month</span>
            <span class={heavyMargin !== null && heavyMargin < 0 ? 'ix-extra-loss' : ''}>Heavy customer margin: <b>{heavyMargin === null ? 'undefined at a $0 price' : `${heavyMargin.toFixed(1)}%`}</b></span>
          </div>
          <p class="ix-note">
            {heavyMargin === null ? 'A zero price has no margin to measure.'
              : heavyMargin < 0 ? 'A heavy customer costs more than they pay.'
              : heavyMargin < +margin ? 'A heavy customer leaves less margin than your target.'
              : 'Both customers meet your margin target at this price.'}
          </p>
        </> : <p class="ix-error ix-note">Enter finite, nonnegative costs and actions, a margin from 0 to under 100%, and a multiplier of at least 1. Use smaller numbers if the calculation is too large.</p>}
      </div>
      <p class="muted ix-note">Price = typical cost / (1 - margin / 100). The multiplier increases AI actions only. Other costs stay fixed. A usage cap or a higher tier can cover heavy use.</p>
      <p class="muted ix-note">Defaults are made-up examples, not quotes. This leaves out any costs you have not entered and is not financial advice.</p>
    </div>
  );
}
