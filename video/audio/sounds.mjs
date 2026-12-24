/** Every sound except the voice, made from plain waves. No recordings, so no licences. */
export const RATE = 48000;
const TAU = Math.PI * 2;
const hz = (note) => 440 * 2 ** ((note - 69) / 12);

/** Makes a sound of `seconds` from a function of time. */
const make = (seconds, wave) => Float32Array.from({ length: Math.round(seconds * RATE) }, (_, i) => wave(i / RATE));

const bell = (notes, seconds, decay) =>
  make(seconds, (t) => {
    let v = 0;
    for (const [note, at] of notes) {
      const s = t - at;
      if (s < 0) continue;
      const f = hz(note);
      const ring = Math.min(1, s / 0.004) * Math.exp(-s * decay);
      v += ring * (Math.sin(TAU * f * s) + 0.35 * Math.sin(TAU * f * 2 * s) * Math.exp(-s * 6) + 0.12 * Math.sin(TAU * f * 3.01 * s) * Math.exp(-s * 12));
    }
    return v;
  });

/** Air moving past: noise through a filter that opens and closes. */
function air(seconds, peak, low, high) {
  let a = 0;
  let b = 0;
  let seed = 7;
  return make(seconds, (t) => {
    seed = (seed * 16807) % 2147483647;
    const noise = seed / 1073741823 - 1;
    const p = t / seconds;
    const shape = p < peak ? (p / peak) ** 2 : ((1 - p) / (1 - peak)) ** 2;
    const k = 1 - Math.exp((-TAU * (low + (high - low) * shape)) / RATE);
    a += k * (noise - a);
    b += k * 0.15 * (a - b);
    return (a - b) * shape;
  });
}

export const SOUNDS = {
  rise: { gain: 0.3, wave: air(1.35, 0.85, 200, 3200) },
  logo: { gain: 0.15, wave: bell([[62, 0], [69, 0.07], [74, 0.14], [78, 0.24], [81, 0.36]], 3.2, 1.9) },
  key: { gain: 0.05, wave: make(0.05, (t) => Math.sin(TAU * 1900 * t) * Math.exp(-t * 160) + 0.6 * Math.sin(TAU * 420 * t) * Math.exp(-t * 110)) },
  click: { gain: 0.2, wave: make(0.14, (t) => Math.sin(TAU * 1300 * t) * Math.exp(-t * 90) + (t > 0.055 ? Math.sin(TAU * 900 * (t - 0.055)) * Math.exp((0.055 - t) * 110) : 0)) },
  swoosh: { gain: 0.24, wave: air(0.95, 0.45, 180, 2400) },
  pop: { gain: 0.09, wave: bell([[81, 0]], 0.7, 9) },
  done: { gain: 0.13, wave: bell([[74, 0], [81, 0.12], [86, 0.24]], 2, 3) },
};

/**
 * Quiet background music in D major at 92 beats per minute: warm chords, a soft bass
 * and light plucked notes that begin when the logo has settled. Returns [left, right].
 */
export function music(seconds) {
  const beat = 60 / 92;
  const bar = beat * 4;
  const CHORDS = [
    [38, [54, 57, 61, 64]], // D
    [35, [54, 57, 62, 66]], // B minor
    [43, [55, 59, 62, 66]], // G
    [45, [57, 59, 64, 69]], // A
  ];
  const size = Math.round(seconds * RATE);
  const sides = [new Float32Array(size), new Float32Array(size)];

  const add = (from, length, pan, gain, wave) => {
    const start = Math.round(from * RATE);
    const end = Math.min(size, start + Math.round(length * RATE));
    const l = gain * Math.cos(((pan + 1) * Math.PI) / 4);
    const r = gain * Math.sin(((pan + 1) * Math.PI) / 4);
    for (let i = start; i < end; i++) {
      const v = wave((i - start) / RATE);
      sides[0][i] += v * l;
      sides[1][i] += v * r;
    }
  };

  for (let n = 0; n * bar < seconds; n++) {
    const [low, chord] = CHORDS[n % CHORDS.length];
    const at = n * bar;
    chord.forEach((note, i) => {
      const f = hz(note);
      const length = bar + 0.9;
      add(at, length, [-0.7, 0.5, -0.3, 0.7][i], 0.05, (t) => {
        const env = Math.min(1, t / 0.8) * Math.min(1, (length - t) / 0.9);
        return env * (Math.sin(TAU * f * t) + 0.5 * Math.sin(TAU * f * 1.004 * t) + 0.18 * Math.sin(TAU * f * 2 * t));
      });
    });
    if (n === 0) continue;
    [0, 1.5, 2.5].forEach((b) => {
      const f = hz(low);
      add(at + b * beat, 0.8, 0, 0.13, (t) => Math.min(1, t / 0.012) * Math.exp(-t * 4) * (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * f * 2 * t)));
    });
    [0, 2, 1, 3, 2, 1, 3, 2].forEach((pick, k) => {
      const f = hz(chord[pick] + 12);
      const v = [1, 0.55, 0.75, 0.5, 0.9, 0.55, 0.7, 0.45][k] * 0.05;
      [[0, 1], [0.75 * beat, 0.35], [1.5 * beat, 0.14]].forEach(([late, soft], e) =>
        add(at + (k * beat) / 2 + late, 0.7, (k % 2 ? 0.5 : -0.5) * (e % 2 ? -1 : 1), v * soft, (t) =>
          Math.min(1, t / 0.005) * Math.exp(-t * 7) * (Math.sin(TAU * f * t) + 0.25 * Math.sin(TAU * f * 2 * t)))
      );
    });
  }
  return sides;
}
