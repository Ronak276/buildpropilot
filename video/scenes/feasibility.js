import { between, clamp, during, easeInOut, html, lerp, line, show } from './motion.js';
import { plan } from './plan.js';

const ADDRESS = '248 Maple Lane';
/** Corners of the glowing lot in the map picture, in frame pixels: back left, back right, front right, front left. */
const ON_MAP = [[999, 706], [1355, 816], [1204, 961], [833, 824]];
const LOT = [1092, 823];
const PLAN = { x: 1040, y: 118, scale: 3.45 };
const FROM_ABOVE = [[0, 0], [220, 0], [220, 222], [0, 222]].map(([x, y]) => [PLAN.x + x * PLAN.scale, PLAN.y + y * PLAN.scale]);
const money = (n) => `$${(Math.round(n / 1000) * 1000).toLocaleString('en-US')}`;

export function feasibility() {
  const el = html(`<div>
    <div class="fill" data-ask>
      <img class="abs map" src="/public/assets/map-base-Deh6w6ZF.webp" alt="">
      <h2 class="abs" style="left:120px;top:206px;width:980px">What can you build on your property?</h2>
      <div class="abs field"><span class="typed"><span></span><i class="caret"></i></span><b>Check feasibility</b></div>
    </div>
    <svg class="fill" data-lot width="1920" height="1080"><polygon fill="#fff" stroke="#424afa" stroke-width="4"/></svg>

    <div class="fill" data-words>
      ${[
        ['7,500 sq ft lot', 'Your property, seen from above.'],
        ['20 ft clear at the back', 'The setback: how far to stay from the property line.'],
        ['Option one: extend the home', 'An addition adds 350 sq ft.'],
        ['Option two: a backyard home', 'A separate small home adds 600 sq ft.'],
      ].map(([a, b]) => `<div class="abs" style="left:120px;top:300px;width:800px"><h2>${a}</h2><p class="sub">${b}</p></div>`).join('')}
    </div>

    <div class="panel" data-panel style="left:0;background:#fff"><h3>Home addition</h3><strong></strong><p style="color:#45516b">350 sq ft × $280 per sq ft</p><div class="total">Total living space<b>2,000 sq ft</b></div></div>
    <div class="panel" data-panel style="left:960px;color:#fff;background:linear-gradient(150deg,#1b2a6b,#0c1937)"><h3>Backyard home</h3><strong></strong><p style="color:#c9d1f7">600 sq ft × $300 per sq ft</p><div class="total">Total living space<b>2,250 sq ft</b></div></div>
    <div class="fill" data-plans></div>

    <div class="fill" data-report style="background:#eceeff">
      <h2 class="abs" style="left:120px;top:300px;width:660px">One clear report</h2>
      <h2 class="abs" style="left:120px;top:250px;width:680px;font-size:92px">Confirm local rules before you build</h2>
      <div class="abs sheet">
        <small>Property feasibility</small><h4>${ADDRESS}</h4>
        <div class="metrics"><div>Lot area<b>7,500 sq ft</b></div><div>Existing home<b>1,650 sq ft</b></div><div>Rear setback<b>20 ft</b></div></div>
        <div class="abs option" style="top:310px;background:#eceeff">Home addition<b>$98,000</b></div>
        <div class="abs option" style="top:478px;background:#1b2a6b;color:#fff">Backyard home<b>$180,000</b></div>
        <div class="abs rules"><svg width="46" height="46" viewBox="0 0 46 46"><rect width="46" height="46" fill="#106955"/><path data-tick d="M12 24l8 8 15-17" pathLength="1" stroke-dasharray="1" fill="none" stroke="#fff" stroke-width="4.5"/></svg>Check boundaries and setbacks with your local planning office.</div>
      </div>
    </div>
    <svg class="abs cursor" viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.2-3.5 6.5z" fill="#0c1937" stroke="#fff" stroke-width="1.5"/></svg>
  </div>`);
  const $ = (s) => el.querySelector(s);
  const ask = $('[data-ask]');
  const map = $('.map');
  const [question] = ask.querySelectorAll('h2');
  const field = $('.field');
  const button = $('.field b');
  const typed = $('.typed span');
  const caret = $('.caret');
  const lot = $('[data-lot]');
  const words = [...$('[data-words]').children];
  const panels = [...el.querySelectorAll('[data-panel]')];
  const report = $('[data-report]');
  const [oneReport, rulesTitle] = report.querySelectorAll('h2');
  const sheet = $('.sheet');
  const rules = $('.rules');
  const cursor = $('.cursor');

  const left = plan();
  const right = plan({ dark: true });
  const main = plan();
  const inReport = plan();
  $('[data-plans]').append(main.el, left.el, right.el);
  sheet.append(inReport.el);

  return {
    el,
    draw(t) {
      if (t > 28.5) return;
      // 1. The address, typed into the same field visitors use on the site.
      const dive = during(t, 8.9, 10.2, easeInOut);
      show(ask, during(t, 4.7, 5.4) * (1 - during(t, 9.35, 10)));
      map.style.transformOrigin = `${LOT[0] + 240}px ${LOT[1]}px`; // The picture starts 240 px left of the frame.
      const zoom = lerp(1.06, 1, during(t, 4.7, 8.9)) * lerp(1, 3.2, dive);
      map.style.transform = `scale(${zoom})`;
      line(question, t, 5.2, 9.3);
      line(field, t, 5.6, 9.3);
      typed.textContent = ADDRESS.slice(0, clamp(Math.floor((t - 6.4) / 0.12) + 1, 0, ADDRESS.length));
      caret.style.opacity = t < 8.2 || Math.floor(t * 2) % 2 ? 1 : 0;
      const press = Math.max(0, 1 - Math.abs(t - 8.78) / 0.13);
      button.style.transform = `scale(${1 - press * 0.05})`;
      const go = during(t, 7.9, 8.65, easeInOut);
      show(cursor, between(t, 7.7, 9.3, 0.25), `translate(${lerp(1180, 860, go)}px, ${lerp(850, 622, go)}px) scale(${1 - press * 0.15})`);

      // 2. The lot on the map turns into the plan from above.
      const turn = during(t, 8.95, 10.25, easeInOut);
      show(lot, between(t, 8.85, 10.45, 0.2));
      const shape = lot.firstElementChild;
      shape.setAttribute('points', ON_MAP.map((p, i) => p.map((v, k) => lerp(LOT[k] + (v - LOT[k]) * zoom, FROM_ABOVE[i][k], turn)).join()).join(' '));
      shape.setAttribute('fill-opacity', turn);

      const split = during(t, 15.65, 16.5, easeInOut);
      words.forEach((el, i) => line(el, t, [10.05, 11.3, 13.15, 14.35][i], [11.3, 13.15, 14.35, 15.8][i]));
      const moving = { x: lerp(PLAN.x, 1080, split), y: lerp(PLAN.y, 500, split), scale: lerp(PLAN.scale, 1.8, split) };
      main.set({
        ...moving,
        opacity: t >= 10.2 ? 1 - during(t, 15.8, 16.2, (p) => p) : 0,
        house: during(t, 10.2, 10.8),
        setback: during(t, 11.3, 12.4, easeInOut),
        dim: during(t, 11.9, 12.4),
        addition: during(t, 13.15, 13.6) * (1 - during(t, 14.2, 14.4)),
        backyard: during(t, 14.35, 14.8),
      });

      // 3. Both options side by side. The plan just seen moves into the right half.
      show(panels[0], t >= 15.6 && t < 20.4 ? 1 : 0, `translateX(${-960 * (1 - split)}px)`);
      show(panels[1], t >= 15.6 && t < 20.4 ? 1 : 0, `translateX(${960 * (1 - split)}px)`);
      panels.forEach((panel, i) => {
        panel.children[1].textContent = money([98000, 180000][i] * during(t, 15.9 + i * 0.25, 17.6 + i * 0.25));
      });
      const visible = t >= 15.65 && t < 20.4 ? 1 : 0;
      left.set({ x: lerp(-700, 120, split), y: 500, scale: 1.8, opacity: visible, addition: 1 });
      right.set({
        ...moving,
        opacity: visible && during(t, 15.7, 16.1, (p) => p),
        backyard: 1,
      });

      // 4. The report, then the reminder to check local rules.
      const open = during(t, 19.35, 20.3, easeInOut);
      report.style.visibility = t >= 19.35 ? 'visible' : 'hidden';
      report.style.clipPath = `inset(${(1 - open) * 100}% 0 0 0)`;
      line(oneReport, t, 19.9, 22);
      line(rulesTitle, t, 22);
      const near = during(t, 21.9, 23.2, easeInOut);
      sheet.style.transformOrigin = '50% 100%';
      sheet.style.transform = `translateY(${lerp(160, 0, during(t, 19.6, 20.7))}px) scale(${lerp(1, 1.05, near)})`;
      inReport.set({ x: 52, y: 310, scale: 1.43, addition: 0, backyard: during(t, 20.4, 20.9) });
      rules.style.background = `color-mix(in srgb, #ccf2e7 ${near * 100}%, #f6f7ff)`;
      rules.querySelector('[data-tick]').style.strokeDashoffset = 1 - during(t, 22.3, 22.9);
    },
  };
}
