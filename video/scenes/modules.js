import { between, clamp, during, easeInOut, html, lerp, show } from './motion.js';

/**
 * The nine homeowner modules. Values come from src/data/features.js.
 * `draw(k)`: k is seconds since the voice names the module; negative before that.
 */
const INK = 'linear-gradient(150deg,#1b2a6b,#0c1937)';
const PURPLE = 'linear-gradient(140deg,#4a51fb,#7940ef)';
export const tick = (color = '#106955') =>
  `<svg class="tick" viewBox="0 0 46 46"><rect width="46" height="46" fill="${color}"/><path d="M12 24l8 8 15-17" fill="none" stroke="#fff" stroke-width="4.5"/></svg>`;
const money = (n) => `$${Math.round(n).toLocaleString('en-US')}`;

function tile(name, text, { panel = '', back = '#fff', note = '', body = '', head = 'width:760px;top:210px' }) {
  return html(`<section class="abs module" style="background:${back}">
    ${panel ? `<div class="abs side-panel" style="background:${panel}"></div>` : ''}
    <div class="abs" style="left:120px;${head}"><h2>${name}</h2><p class="sub">${text}</p>${note ? `<p class="note">${note}</p>` : ''}</div>
    ${body}</section>`);
}

function roadmap() {
  const stages = [['Planning', 'Complete', '#ccf2e7', '#106955'], ['Permits', 'Under review', '#ffe6b8', '#704300'], ['Work begins', 'Pending approval', '#eceeff', '#424afa']];
  const el = tile('Project roadmap', 'Every stage of your home project, in order.', {
    head: 'width:1500px;top:170px',
    body: `<div class="abs road"><i></i></div>${stages.map(([name, state, bg, ink], i) =>
      `<div class="abs stage" style="left:${120 + i * 580}px"><b></b><div style="background:${bg};color:${ink}"><strong>${name}</strong>${state}</div></div>`).join('')}`,
  });
  const road = el.querySelector('.road i');
  const items = [...el.querySelectorAll('.stage')];
  return { el, draw(k) {
    const p = during(k, 0, 2.2, easeInOut);
    road.style.width = `${lerp(120, 580 + 260, p)}px`;
    items.forEach((item, i) => {
      const now = during(k, [0, 1, 2][i], [0.5, 1.5, 2.5][i]);
      item.children[1].style.transform = `translateY(${-14 * Math.sin(Math.PI * now)}px)`;
      item.children[0].style.background = i === 0 || (i === 1 && now > 0.5) ? '#424afa' : '#fff';
    });
  } };
}

function bids() {
  const quote = (name, price, second, x) => `<div class="abs quote" style="left:${x}px"><small>${name}</small><strong>${price}</strong>
    <p>${tick()}Cabinets</p><p data-second>${second}</p></div>`;
  const el = tile('Bid comparison', 'The lower price is not always the full price.', {
    back: '#eceeff', head: 'width:560px;top:210px',
    body: quote('Quote A', '$8,400', `${tick()}Installation`, 740) + quote('Quote B', '$7,200', '<span class="cross">×</span>No installation', 1270) +
      '<div class="abs ask" style="left:740px;top:772px;width:1030px">Ask Quote B for the installation price first.</div>',
  });
  const missing = el.querySelectorAll('[data-second]')[1];
  const ask = el.querySelector('.ask');
  return { el, draw(k) {
    const p = during(k, 1.4, 1.9);
    missing.style.background = `color-mix(in srgb, #ffe6b8 ${p * 100}%, #fff)`;
    missing.style.transform = `scale(${1 + 0.07 * Math.sin(Math.PI * p)})`;
    const up = during(k, 2.1, 2.7);
    show(ask, up, `translateY(${30 * (1 - up)}px)`);
  } };
}

function permits() {
  const el = tile('Permit tracker', 'Follow the application until the permit is issued.', {
    panel: INK,
    body: `<div class="abs steps"><i class="rail"><b></b></i>
      ${[['Kitchen plans', 'Submitted'], ['Plan review', 'In progress'], ['Permit', 'Not yet issued']].map(([a, b]) => `<div><u></u><span><strong>${a}</strong>${b}</span></div>`).join('')}</div>`,
  });
  const rail = el.querySelector('.rail b');
  const steps = [...el.querySelectorAll('.steps > div')];
  return { el, draw(k) {
    const p = during(k, 0.4, 2, easeInOut);
    rail.style.height = `${50 * p}%`;
    steps.forEach((step, i) => {
      const lit = [1, during(k, 1.2, 1.7), 0][i];
      step.style.opacity = lerp(0.5, 1, lit);
      step.firstElementChild.style.background = `color-mix(in srgb, #7c83ff ${lit * 100}%, #1b2a6b)`;
    });
  } };
}

function briefing() {
  const el = tile('Daily briefing', 'What needs you today, before work starts.', {
    panel: PURPLE, note: 'In the Pro Agent and Brokerage plans',
    body: `<div class="abs sun-box"><div class="abs sun"></div></div><div class="abs brief">
      ${[['12', 'open tasks across 3 homes'], ['2', 'items overdue'], ['2', 'decisions waiting']].map(([n, text]) => `<div><strong>${n}</strong>${text}</div>`).join('')}</div>`,
  });
  const sun = el.querySelector('.sun');
  const rows = [...el.querySelectorAll('.brief > div')];
  return { el, draw(k) {
    sun.style.transform = `translateY(${lerp(230, 0, during(k, -0.4, 2.2))}px)`;
    rows.forEach((row, i) => { row.style.transform = `translateX(${lerp(0, 1, Math.sin(Math.PI * during(k, 0.6 + i * 0.35, 1.3 + i * 0.35))) * 26}px)`; });
  } };
}

function logs() {
  const cabinet = (x, y, w, h) => `<g data-cabinet><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c6d3ee" stroke="#869dc6" stroke-width="3"/><path d="M${x + w - 18} ${y + h / 2 - 16}v32" stroke="#424afa" stroke-width="5"/></g>`;
  const el = tile('Daily logs', 'See what changed at home today.', {
    back: '#fff', panel: '#eceeff',
    body: `<svg class="abs" style="left:980px;top:120px" width="860" height="470" viewBox="0 0 860 470">
        <rect width="860" height="430" fill="#fff"/><rect x="330" y="40" width="200" height="130" fill="#dfe5fb" stroke="#869dc6" stroke-width="3"/><path d="M430 40v130" stroke="#869dc6" stroke-width="3"/>
        ${[30, 170, 550, 690].map((x) => cabinet(x, 40, 140, 130)).join('')}${[30, 170, 310, 450, 590, 730].map((x) => cabinet(x, 290, x === 730 ? 100 : 140, 140)).join('')}
        <path data-floor d="M0 432C160 432 220 432 330 432S560 432 860 432V470H0Z" fill="#1b2a6b"/><path data-mark d="M330 416q100-34 200 0" fill="none" stroke="#7940ef" stroke-width="6" stroke-dasharray="14 10"/></svg>
      <div class="abs log">${[['Done', 'Old cabinets removed'], ['Found', 'Uneven flooring'], ['Next', 'Review repair quote']].map(([a, b]) => `<p><b>${a}</b>${b}</p>`).join('')}</div>`,
  });
  const cabinets = [...el.querySelectorAll('[data-cabinet]')];
  const mark = el.querySelector('[data-mark]');
  const floor = el.querySelector('[data-floor]');
  const rows = [...el.querySelectorAll('.log p')];
  return { el, draw(k) {
    cabinets.forEach((g, i) => { const p = during(k, 0.5 + i * 0.11, 1 + i * 0.11); g.style.opacity = 1 - p; g.style.transform = `translateY(${p * 40}px)`; });
    const bump = during(k, 1.9, 2.4);
    floor.setAttribute('d', `M0 432C160 432 220 432 330 ${432 - 4 * bump}S${460} ${432 - 26 * bump} 530 ${432 - 4 * bump}S700 432 860 432V470H0Z`);
    mark.style.opacity = bump;
    rows.forEach((row, i) => { row.style.background = `color-mix(in srgb, ${['#ccf2e7', '#ffe6b8', '#dfe2ff'][i]} ${during(k, [0.6, 1.9, 2.7][i], [1.1, 2.4, 3.2][i]) * 100}%, #fff)`; });
  } };
}

function approvals() {
  const el = tile('Questions & approvals', 'Agree on the details before anyone orders.', {
    back: '#fff',
    body: `<div class="abs wall-tiles">${'<i></i>'.repeat(24)}</div>
      <div class="abs decide"><span><small>Which finish?</small><strong>Matte porcelain</strong></span><b><em>Approve</em><em>Approved</em></b></div>
      <svg class="abs cursor" viewBox="0 0 24 24"><path d="M4 2l15 11-7 1.2-3.5 6.5z" fill="#0c1937" stroke="#fff" stroke-width="1.5"/></svg>`,
  });
  const tiles = [...el.querySelectorAll('.wall-tiles i')];
  const button = el.querySelector('.decide b');
  const [before, after] = button.children;
  const cursor = el.querySelector('.cursor');
  return { el, draw(k) {
    tiles.forEach((item, i) => {
      const p = during(k, 0.3 + ((i % 6) + Math.floor(i / 6)) * 0.12, 0.8 + ((i % 6) + Math.floor(i / 6)) * 0.12);
      item.style.background = `color-mix(in srgb, #a9b4e6 ${p * 100}%, #dfe5fb)`;
      item.style.transform = `scaleX(${Math.abs(Math.cos(Math.PI * p))})`;
    });
    const press = Math.max(0, 1 - Math.abs(k - 3) / 0.13);
    const done = during(k, 3.05, 3.3);
    button.style.transform = `scale(${1 - press * 0.06})`;
    button.style.background = done > 0.5 ? '#106955' : 'linear-gradient(90deg,#424afa,#7940ef)';
    before.style.opacity = 1 - done; after.style.opacity = done;
    const go = during(k, 2.1, 2.9, easeInOut);
    show(cursor, between(k, 1.9, 3.9, 0.25), `translate(${lerp(1500, 1690, go)}px, ${lerp(980, 800, go)}px) scale(${1 - press * 0.15})`);
  } };
}

function payments() {
  // Widths follow the amounts: 12, 20 and 3 of 35 thousand.
  const parts = [['First draw', 12000, '#424afa', '#fff'], ['After inspection', 20000, '#7940ef', '#fff'], ['Reserve', 3000, '#ffe6b8', '#704300']];
  const el = tile('Payment schedule', 'Pay when the work is done, not before.', {
    back: '#eceeff', head: 'width:1500px;top:170px',
    body: `<div class="abs bar">${parts.map(([, amount, bg]) => `<div style="flex:${amount};background:#fff"><i style="background:${bg}"></i></div>`).join('')}</div>
      <div class="abs amounts">${parts.map(([name, amount]) => `<div><strong>${money(amount)}</strong>${name}</div>`).join('')}</div>`,
  });
  const fills = [...el.querySelectorAll('.bar i')];
  const amounts = [...el.querySelectorAll('.amounts strong')];
  return { el, draw(k) {
    fills.forEach((fill, i) => {
      const p = during(k, 0.2 + i * 0.9, 1.3 + i * 0.9, easeInOut);
      fill.style.width = `${lerp(i ? 0 : 30, 100, p)}%`;
      amounts[i].style.color = p > 0.5 ? '#424afa' : '#0c1937';
    });
  } };
}

function onboarding() {
  const el = tile('Contractor onboarding', 'Know who is working on your home.', {
    panel: INK, note: 'Insurance tracking is in the Brokerage plan',
    body: `<div class="abs badge"><i></i><h3>Cedar Electric</h3>
      ${['Invite accepted', 'Business name matched', 'Insurance expires in 12 days'].map((text, i) => `<p>${i < 2 ? tick() : '<span class="cross">!</span>'}${text}</p>`).join('')}</div>`,
  });
  const badge = el.querySelector('.badge');
  const rows = [...badge.querySelectorAll('p')];
  return { el, draw(k) {
    badge.style.transform = `rotate(${Math.sin(clamp(k + 0.6, 0, 4) * 3.2) * 3.4 * Math.exp(-clamp(k + 0.6, 0, 9) * 0.9)}deg)`;
    rows.forEach((row, i) => {
      const p = during(k, [0.7, 1.3, 2.3][i], [1.1, 1.7, 2.8][i]);
      row.style.background = `color-mix(in srgb, ${i < 2 ? '#ccf2e7' : '#ffe6b8'} ${p * 100}%, #f6f7ff)`;
      row.style.transform = `scale(${1 + 0.04 * Math.sin(Math.PI * p)})`;
    });
  } };
}

function changes() {
  const el = tile('Change orders', 'See the effect on your budget first.', {
    back: '#fff', panel: '#eceeff',
    body: `<div class="abs change"><small>Floor leveling</small><strong>+$850</strong></div>
      <div class="abs reserve"><small>Reserve left if you approve</small><strong></strong><div><i></i></div></div>`,
  });
  const card = el.querySelector('.change');
  const left = el.querySelector('.reserve strong');
  const bar = el.querySelector('.reserve i');
  return { el, draw(k) {
    const p = during(k, 1.2, 2.6, easeInOut);
    left.textContent = money(lerp(3000, 2150, p));
    bar.style.width = `${lerp(100, (2150 / 3000) * 100, p)}%`;
    card.style.transform = `translateY(${Math.sin(Math.PI * during(k, 0.9, 1.5)) * 24}px)`;
  } };
}

export const modules = () => [roadmap(), bids(), permits(), briefing(), logs(), approvals(), payments(), onboarding(), changes()];
