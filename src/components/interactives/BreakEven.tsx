// Break-even: when does a home AI server pay for itself compared with paying per use?
// Every number is an input; the defaults are placeholders to change, not quotes.
import { useState } from 'preact/hooks';

export default function BreakEven() {
  const [box, setBox] = useState(2500);
  const [apiMonthly, setApiMonthly] = useState(150);
  const [share, setShare] = useState(60);
  const [watts, setWatts] = useState(120);
  const [hours, setHours] = useState(12);
  const [kwh, setKwh] = useState(0.15);

  const powerMonthly = (watts / 1000) * hours * 30 * kwh;
  const saved = (apiMonthly * share) / 100 - powerMonthly;
  const months = saved > 0 ? box / saved : Infinity;

  const num = (v: number, set: (n: number) => void, step = 1) => (
    <input type="number" min="0" step={step} value={v} onInput={(e) => set(+(e.target as HTMLInputElement).value || 0)} />
  );

  return (
    <div class="ix card">
      <div class="ix-head">
        <strong>Try it: does a home AI server pay for itself?</strong>
        <span class="muted">Put in your own numbers. Defaults are examples only.</span>
      </div>
      <div class="ix-controls be-grid">
        <label>Price of the machine ($){num(box, setBox, 50)}</label>
        <label>What you spend on AI per month now ($){num(apiMonthly, setApiMonthly, 5)}</label>
        <label>Share of that work a local model could do (%){num(share, setShare, 5)}</label>
        <label>Average power draw while working (watts){num(watts, setWatts, 10)}</label>
        <label>Hours per day it works{num(hours, setHours, 1)}</label>
        <label>Electricity price ($ per kWh){num(kwh, setKwh, 0.01)}</label>
      </div>
      <div class="ix-stats" aria-live="polite">
        <span>Electricity: <b>${powerMonthly.toFixed(0)}</b>/month</span>
        <span>{saved >= 0 ? 'Net saving' : 'Extra cost'}: <b>${Math.abs(saved).toFixed(0)}</b>/month</span>
        <span>Break-even: <b>{Number.isFinite(months) ? `${months.toFixed(0)} months` : 'never at these numbers'}</b></span>
      </div>
      <p class="muted ix-note">
        This leaves out two things that often decide it: privacy (some data should never leave your building) and your time setting it up and keeping it running. If break-even is over two years, hardware will likely be cheaper or faster by then.
      </p>
    </div>
  );
}
