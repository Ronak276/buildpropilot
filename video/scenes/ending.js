import { ENDING_IN } from '../script.js';
import { between, during, easeInOut, html, lerp, line, show } from './motion.js';

/** The logo returns to the middle (see logo.js), with one thing left to do. */
export function ending() {
  const el = html(`<div class="fill" style="background:#f6f7ff">
    <h2 class="abs" style="left:260px;top:520px;width:1400px;font-size:92px;text-align:center">Know what is possible before you spend</h2>
    <div class="abs join"><b>Create your account</b></div>
    <svg class="abs cursor" viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.2-3.5 6.5z" fill="#0c1937" stroke="#fff" stroke-width="1.5"/></svg></div>`);
  const title = el.querySelector('h2');
  const join = el.querySelector('.join');
  const button = join.firstElementChild;
  const cursor = el.querySelector('.cursor');
  return {
    el,
    draw(t) {
      el.style.visibility = t >= ENDING_IN ? 'visible' : 'hidden';
      el.style.clipPath = `inset(${(1 - during(t, ENDING_IN, ENDING_IN + 0.9, easeInOut)) * 100}% 0 0 0)`;
      if (t < ENDING_IN) { [title, join, cursor].forEach((item) => show(item, 0)); return; }
      line(title, t, 92.5);
      line(join, t, 94.6);
      const press = Math.max(0, 1 - Math.abs(t - 96.95) / 0.13);
      button.style.transform = `scale(${1 - press * 0.05})`;
      const go = during(t, 95.8, 96.8, easeInOut);
      show(cursor, between(t, 95.6, 98, 0.25), `translate(${lerp(1500, 1190, go)}px, ${lerp(940, 822, go)}px) scale(${1 - press * 0.15})`);
    },
  };
}
