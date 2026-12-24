import { DOCK_LABELS } from '/src/data/features.js';
import { AGENTS_IN, MODULE_TIMES, REPORT_OUT } from '../script.js';
import { clamp, during, easeInOut, html, lerp } from './motion.js';
import { modules } from './modules.js';

/**
 * The dashboard is one large wall: nine modules, each as big as the whole frame.
 * The camera pulls back to show all of them, or moves in until one fills the frame.
 */
const STEP = [2070, 1230]; // One module plus the gap beside or below it.
const ALL = { x: 486, y: 130, s: 0.215 };
const middle = (i) => [(i % 3) * STEP[0] + 960, Math.floor(i / 3) * STEP[1] + 540];
const at = ([cx, cy], s) => ({ x: 960 - cx * s, y: 540 - cy * s, s });

/** Zooms so that the view travels in a straight line. */
function zoom(a, b, p) {
  const s = a.s * (b.s / a.s) ** p;
  const q = (s - a.s) / (b.s - a.s);
  return { x: lerp(a.x, b.x, q), y: lerp(a.y, b.y, q), s };
}

function camera(t) {
  const out = during(t, REPORT_OUT, REPORT_OUT + 1.5, easeInOut);
  if (t < MODULE_TIMES[0] - 1.3) return zoom(at(middle(0), 1), ALL, clamp(out, 0, 1));
  if (t < MODULE_TIMES[0]) return zoom(ALL, at(middle(0), 1), during(t, MODULE_TIMES[0] - 1.3, MODULE_TIMES[0] - 0.05, easeInOut));
  let i = MODULE_TIMES.findLastIndex((start) => t >= start - 1.7);
  if (i % 3 && t < MODULE_TIMES[i] - 1) i -= 1; // Moves within a row are shorter.
  if (i < 1) return at(middle(0), 1);
  const newRow = i % 3 === 0;
  const p = during(t, MODULE_TIMES[i] - (newRow ? 1.7 : 1), MODULE_TIMES[i] - 0.05, easeInOut);
  const [from, to] = [middle(i - 1), middle(i)];
  const back = (newRow ? 0.27 : 0.88) ** Math.sin(Math.PI * p);
  return at([lerp(from[0], to[0], p), lerp(from[1], to[1], p)], back);
}

export function dashboard(report) {
  const el = html(`<div class="fill" style="background:#e4e7fb"><div class="abs wall"></div>
    <nav class="abs side">${DOCK_LABELS.map((label, i) => `<span${i ? '' : ' class="on"'}>${label}</span>`).join('')}</nav></div>`);
  const wall = el.querySelector('.wall');
  const side = el.querySelector('.side');
  const tiles = modules();
  tiles.forEach((tile, i) => {
    tile.el.style.left = `${(i % 3) * STEP[0]}px`;
    tile.el.style.top = `${Math.floor(i / 3) * STEP[1]}px`;
  });
  wall.append(...tiles.map((tile) => tile.el));

  return {
    el,
    draw(t) {
      const on = t >= REPORT_OUT && t < AGENTS_IN + 1.1;
      el.style.visibility = on ? 'visible' : 'hidden';
      const { x, y, s } = camera(t);
      const move = `translate(${x}px, ${y}px) scale(${s})`;
      // The report sits exactly over the first module and fades into it.
      const leaving = t >= REPORT_OUT;
      report.style.transformOrigin = '0 0';
      report.style.overflow = 'hidden';
      report.style.transform = leaving ? move : '';
      report.style.opacity = 1 - during(t, REPORT_OUT + 0.7, REPORT_OUT + 1.4);
      report.style.display = t > REPORT_OUT + 1.4 ? 'none' : '';
      if (!on) return;
      wall.style.transform = move;
      side.style.transform = `translateX(${-360 * clamp((s - ALL.s) / 0.16)}px)`;
      tiles.forEach((tile, i) => {
        tile.draw(t - MODULE_TIMES[i]);
        // On the full view, a light runs over the modules one after another.
        const lit = Math.sin(Math.PI * during(t, 28.9 + i * 0.38, 29.9 + i * 0.38, (p) => p));
        tile.el.style.transform = lit > 0.001 ? `scale(${1 + 0.07 * lit})` : '';
        tile.el.style.boxShadow = lit > 0.001 ? `0 0 0 ${30 * lit}px #424afa` : '';
        tile.el.style.zIndex = lit > 0.001 ? 1 : 0;
      });
    },
  };
}
