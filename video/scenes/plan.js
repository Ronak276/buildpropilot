import { clamp, during, html, lerp } from './motion.js';

let count = 0;

/** The lot, drawn from above. Same shapes and sizes as FeasibilityReport.jsx. */
export function plan({ dark = false } = {}) {
  const id = `stripes${(count += 1)}`;
  const ink = dark ? '#fff' : '#26345a';
  const el = html(`<div class="abs plan" style="left:0;top:0;transform-origin:0 0;width:220px;height:222px">
    <svg viewBox="40 10 220 222" width="220" height="222" style="overflow:visible">
      <defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#4548ef"/><path d="M0 0V6" stroke="#888aff" stroke-width="2"/></pattern></defs>
      <path data-lot d="M40 10H260V232H40Z" fill="${dark ? '#ffffff14' : '#fff'}" stroke="${dark ? '#8fa0e6' : '#424afa'}" stroke-width="1.2"/>
      <g data-trees fill="#c7e4dc" stroke="#83b8af" stroke-width=".7">
        <circle cx="221" cy="181" r="13"/><circle cx="229" cy="160" r="9"/><circle cx="79" cy="72" r="11"/></g>
      <g data-house><path d="M69 118H180V199H69Z" fill="#c6d3ee" stroke="#869dc6"/>
        <text x="124" y="163" font-size="10">Existing home</text></g>
      <path data-back d="M56 48H244V210H56Z" fill="none" stroke="${dark ? '#aab7f2' : '#7940ef'}" stroke-width="1.3" stroke-dasharray="4 4"/>
      <g data-dim stroke="${dark ? '#fff' : '#7940ef'}" stroke-width="1.2" fill="none">
        <path d="M150 12V46M146 16l4-4 4 4M146 42l4 4 4-4"/>
        <text x="158" y="33" font-size="11.5" stroke="none" style="text-anchor:start;fill:${ink}">20 ft</text></g>
      ${[[88, 85, 92, 33, '350 sq ft'], [143, 55, 92, 50, '600 sq ft']]
        .map(([x, y, w, h, label]) => `<g data-new style="transform-box:fill-box;transform-origin:50% 100%">
          <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>
          <text x="${x + w / 2}" y="${y + h / 2 + 4}" font-size="12.5" style="fill:#fff">${label}</text></g>`)
        .join('')}
    </svg></div>`);
  const part = (name) => el.querySelector(`[data-${name}]`);
  const [addition, backyard] = el.querySelectorAll('[data-new]');
  const back = part('back');
  const grow = (g, p) => {
    g.style.opacity = clamp(p * 2);
    g.style.transform = `scale(${lerp(0.86, 1, p)})`;
  };
  return {
    el,
    /** x, y, scale in pixels; the rest go from 0 (hidden) to 1 (shown). */
    set({ x, y, scale, opacity = 1, lot = 1, house = 1, setback = 1, dim = 1, addition: a = 0, backyard: b = 0 }) {
      el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      el.style.opacity = opacity;
      el.style.visibility = opacity ? 'visible' : 'hidden';
      part('lot').style.opacity = lot;
      part('house').style.opacity = house;
      part('trees').style.opacity = house;
      back.style.clipPath = `inset(-2px ${(1 - setback) * 100}% -2px -2px)`;
      part('dim').style.opacity = dim;
      grow(addition, a);
      grow(backyard, b);
    },
  };
}
