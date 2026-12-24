import { AGENTS_IN, ENDING_IN, LINES } from '../script.js';
import { between, during, easeInOut, html, lerp, show } from './motion.js';
import { plan } from './plan.js';

const start = LINES.find((item) => item.id === 'agents').at;
const report = LINES.find((item) => item.id === 'client').at;
/** When the voice says each tool. */
const SPOKEN = [start + 1.2, start + 2.2, start + 3.6, start + 5.1, report];

/** The agents' tools: the list on the left follows the voice, the picture on the right shows each one. */
export function agents() {
  const names = ['Address & zoning', 'Build options', 'Cost & return', 'Property shortlist', 'Property reports'];
  const el = html(`<div class="fill" style="background:#fff">
    <h2 class="abs" style="left:120px;top:170px;font-size:84px;width:760px">For real estate agents</h2>
    <div class="abs tools">${names.map((name) => `<p>${name}</p>`).join('')}</div>
    <p class="abs note" style="left:120px;top:868px;margin:0">Features depend on the plan</p>
    <div class="abs side-panel" style="background:linear-gradient(150deg,#1b2a6b,#0c1937)"></div>
    <div class="fill view"></div><div class="fill view"></div>
    <div class="fill view"><div class="abs sum"><p>Purchase and remodel<strong>$575,000</strong></p><p>Other costs<strong>$10,000</strong></p>
      <p>Estimated value after work<strong>$590,000</strong></p><p class="gap">Room left<strong>$5,000</strong></p></div></div>
    <div class="fill view"><div class="abs homes">${[['Maple Lane', 'Second viewing', '#ccf2e7', '#106955'], ['Oak Street', 'Awaiting bids', '#ffe6b8', '#704300'], ['Lake Road', 'Passed', '#dfe2ff', '#26345a']]
      .map(([a, b, bg, ink]) => `<p>${a}<b style="background:${bg};color:${ink}">${b}</b></p>`).join('')}</div></div>
    <div class="fill view"><div class="abs paper"><small>Buyer report</small><h4>248 Maple Lane</h4>
      <p>Asking price<b>$540,000</b></p><p>Planned improvements<b>$35,000</b></p><p class="total-line">Total before fees<b>$575,000</b></p></div></div>
  </div>`);
  const rows = [...el.querySelectorAll('.tools p')];
  const views = [...el.querySelectorAll('.view')];
  const lot = plan({ dark: true });
  const options = plan({ dark: true });
  views[0].append(lot.el);
  views[1].append(options.el);
  const sums = [...el.querySelectorAll('.sum p')];
  const homes = [...el.querySelectorAll('.homes p')];
  const paper = el.querySelector('.paper');
  const at = { x: 1055, y: 150, scale: 3.2 };

  return {
    el,
    draw(t) {
      const on = t >= AGENTS_IN && t < ENDING_IN + 1.2;
      el.style.visibility = on ? 'visible' : 'hidden';
      if (!on) { views.forEach((view) => show(view, 0)); return; }
      el.style.clipPath = `inset(${(1 - during(t, AGENTS_IN, AGENTS_IN + 0.9, easeInOut)) * 100}% 0 0 0)`;
      rows.forEach((row, i) => {
        const p = during(t, SPOKEN[i] - 0.1, SPOKEN[i] + 0.25) * (i === 4 ? 1 : 1 - during(t, SPOKEN[i + 1] - 0.1, SPOKEN[i + 1] + 0.25));
        row.style.background = `linear-gradient(90deg,#424afa,#7940ef) no-repeat 0 0 / ${p * 100}% 100%`;
        row.style.color = p > 0.4 ? '#fff' : '#26345a';
      });
      views.forEach((view, i) => {
        const from = i ? SPOKEN[i] - 0.15 : AGENTS_IN;
        const to = i === 4 ? Infinity : SPOKEN[i + 1] + 0.1;
        show(view, i === 4 ? during(t, from, from + 0.35) : between(t, from, to, 0.25));
      });
      const vis = (i) => views[i].style.visibility !== 'hidden';
      // The drawings set their own visibility, so they are switched off with their view.
      lot.set({ ...at, opacity: vis(0) ? 1 : 0, setback: during(t, start + 0.2, SPOKEN[0] + 0.4, easeInOut), dim: during(t, SPOKEN[0], SPOKEN[0] + 0.4) });
      options.set({ ...at, opacity: vis(1) ? 1 : 0, addition: 1 - during(t, SPOKEN[1] + 0.6, SPOKEN[1] + 0.8), backyard: during(t, SPOKEN[1] + 0.7, SPOKEN[1] + 1.1) });
      sums.forEach((row, i) => { const p = during(t, SPOKEN[2] - 0.1 + i * 0.18, SPOKEN[2] + 0.35 + i * 0.18); row.style.opacity = p; row.style.transform = `translateY(${30 * (1 - p)}px)`; });
      homes.forEach((row, i) => { const p = during(t, SPOKEN[3] - 0.1 + i * 0.18, SPOKEN[3] + 0.35 + i * 0.18); row.style.opacity = p; row.style.transform = `translateX(${60 * (1 - p)}px)`; });
      paper.style.transform = `translateY(${lerp(180, 0, during(t, report - 0.15, report + 0.8))}px)`;
    },
  };
}
