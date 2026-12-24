import { ENDING_IN } from '../script.js';
import { during, easeInOut, easeOut, html, lerp } from './motion.js';

/** Views of the logo as [centre x, centre y, width of the whole frame] in logo units. */
const CLOSE = [62, 29, 12];
const LARGE = [162.5, 33, 600];
// 217 px wide, 120 px from the left and 64 px from the top.
const UNIT = 325 / 217;
const CORNER = [(960 - 120) * UNIT, (540 - 64) * UNIT, 1920 * UNIT];

// Above the closing headline.
const CLOSING = [162.5, 83, 600];

const APART = [[-16, -12], [15, -9], [3, 17]];

const zoom = (a, b, p) => {
  const w = a[2] * (b[2] / a[2]) ** p;
  // Move the centre in step with the zoom, so the path looks straight.
  const q = a[2] === b[2] ? p : (w - a[2]) / (b[2] - a[2]);
  return [lerp(a[0], b[0], q), lerp(a[1], b[1], q), w];
};

/** The camera starts inside the mark, pulls back, then parks the logo in the corner. */
export async function logo() {
  const file = await (await fetch('/public/buildpropilot-logo.svg')).text();
  const el = html(`<div class="fill">${file}</div>`);
  const svg = el.querySelector('svg');
  svg.setAttribute('width', 1920);
  svg.setAttribute('height', 1080);
  const [a, b, c, ...letters] = svg.querySelectorAll('path');
  const blocks = [a, b, c];
  const places = letters.map((path) => path.getAttribute('transform'));

  // The name rises from behind a straight edge.
  const ns = 'http://www.w3.org/2000/svg';
  svg.insertAdjacentHTML('afterbegin', '<clipPath id="name"><rect x="66" y="2" width="262" height="62"/></clipPath>');
  const name = document.createElementNS(ns, 'g');
  name.setAttribute('clip-path', 'url(#name)');
  letters.forEach((path) => name.append(path));
  svg.append(name);

  return {
    el,
    draw(t) {
      let view = zoom(CLOSE, LARGE, during(t, 0, 1.7, easeInOut));
      if (t > 4.5) view = zoom(LARGE, CORNER, during(t, 4.5, 5.4, easeInOut));
      if (t > ENDING_IN) view = zoom(CORNER, CLOSING, during(t, ENDING_IN + 0.1, ENDING_IN + 1.2, easeInOut));
      const h = (view[2] * 9) / 16;
      svg.setAttribute('viewBox', `${view[0] - view[2] / 2} ${view[1] - h / 2} ${view[2]} ${h}`);
      const joined = during(t, 0.3, 1.35, easeInOut);
      blocks.forEach((path, i) =>
        path.setAttribute('transform', `translate(${APART[i][0] * (1 - joined)} ${APART[i][1] * (1 - joined)})`)
      );
      letters.forEach((path, i) => {
        const up = during(t, 1.15 + i * 0.045, 1.85 + i * 0.045, easeOut);
        path.setAttribute('transform', `translate(0 ${64 * (1 - up)}) ${places[i]}`);
      });
    },
  };
}
