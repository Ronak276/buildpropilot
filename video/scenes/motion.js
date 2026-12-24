/** Small helpers. Every scene is drawn from the time alone, so any frame can be rendered. */
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const easeOut = (p) => 1 - (1 - p) ** 4;
export const easeInOut = (p) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);

/** 0 before `from`, 1 after `to`, eased between. */
export const during = (t, from, to, ease = easeOut) => ease(clamp((t - from) / (to - from)));
/** Fades in over `from`…`from + fade` and out again before `to`. */
export const between = (t, from, to, fade = 0.35) =>
  Math.min(during(t, from, from + fade), 1 - during(t, to - fade, to));

export const show = (el, opacity, transform = '') => {
  el.style.opacity = opacity;
  el.style.visibility = opacity <= 0.001 ? 'hidden' : 'visible';
  el.style.transform = transform;
};
/** Text that comes up into place and leaves upwards. */
export const line = (el, t, from, to = Infinity) => {
  const enter = during(t, from, from + 0.6);
  const leave = to === Infinity ? 0 : during(t, to - 0.3, to, (p) => p * p);
  show(el, enter * (1 - leave), `translateY(${lerp(44, 0, enter) - leave * 30}px)`);
};
export const html = (markup) => {
  const holder = document.createElement('div');
  holder.innerHTML = markup.trim();
  return holder.firstElementChild;
};
