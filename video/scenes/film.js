import { ENDING_IN } from '../script.js';
import { agents } from './agents.js';
import { dashboard } from './dashboard.js';
import { ending } from './ending.js';
import { feasibility } from './feasibility.js';
import { logo } from './logo.js';
import { during, html, show } from './motion.js';

const stage = document.getElementById('stage');

const mark = await logo();
const check = feasibility();
// Later scenes lie on top; the logo stays above all of them.
const scenes = [dashboard(check.el), check, agents(), ending(), mark];
const sample = html('<div style="inset:auto"><span class="sample">Sample data</span></div>');
const caption = html('<div class="caption"><span></span></div>');
stage.append(...scenes.map((scene) => scene.el), sample);

/** Draws one exact moment. The renderer calls this for every frame. */
window.seek = (t) => {
  scenes.forEach((scene) => scene.draw(t));
  show(sample, during(t, 5.4, 5.8) * (1 - during(t, ENDING_IN, ENDING_IN + 0.3)));
};

/** Shows one subtitle on a transparent frame. The renderer lays these pictures over the film. */
window.showCaption = (text, size) => {
  stage.replaceChildren(caption);
  stage.style.background = document.body.style.background = 'transparent';
  caption.className = `caption ${size}`;
  caption.firstElementChild.textContent = text;
};
await document.fonts.load('600 40px Inter');
await Promise.all([...document.images].map((img) => img.decode()));
window.seek(0);
window.ready = true;
