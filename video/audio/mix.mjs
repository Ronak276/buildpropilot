/** Puts voice, music and effects together: `npm run sound -- [seconds]`. Writes audio/out/mix.wav. */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';
import { CUES, LINES, FILM_END } from '../script.js';
import { music, RATE, SOUNDS } from './sounds.mjs';

const seconds = Number(process.argv[2] ?? FILM_END);
const size = Math.round(seconds * RATE);
const path = (name) => fileURLToPath(new URL(`./out/${name}`, import.meta.url));

function run(args, input) {
  const { status, stdout, stderr } = spawnSync(ffmpeg, args, { input, maxBuffer: 2 ** 29 });
  if (status) throw new Error(stderr.toString());
  return { stdout, log: stderr.toString() };
}

// Voice, a little warmer and evened out.
const voice = new Float32Array(size);
for (const { id, at, until } of LINES) {
  if (at >= seconds) continue;
  const { stdout } = run([
    '-v', 'error', '-i', path(`${id}.wav`),
    '-af', 'highpass=f=70,equalizer=f=180:t=q:w=1:g=1.5,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=1.5',
    '-ac', '1', '-ar', String(RATE), '-f', 'f32le', '-',
  ]);
  const said = new Float32Array(stdout.buffer.slice(stdout.byteOffset, stdout.byteOffset + stdout.length));
  let last = said.length - 1;
  while (last && Math.abs(said[last]) < 0.01) last--;
  const end = at + last / RATE;
  console.log(id, `${at}s to ${end.toFixed(2)}s`);
  if (end > until + 0.1) throw new Error(`"${id}" is still speaking at its end time (${until}s). Change it in script.js.`);
  const start = Math.round(at * RATE);
  for (let i = 0; i < said.length && start + i < size; i++) voice[start + i] += said[i];
}

const [left, right] = music(seconds);
const out = new Float32Array(size * 2);
let duck = 1;
for (let i = 0; i < size; i++) {
  const t = i / RATE;
  // The music steps back just before each line and returns after it.
  const speaking = LINES.some(({ at, until }) => t > at - 0.25 && t < until + 0.15);
  duck += ((speaking ? 0.42 : 1) - duck) / (RATE * (speaking ? 0.12 : 0.45));
  const fade = Math.min(1, t / 0.6, (seconds - t) / 1.6);
  out[i * 2] = voice[i] + left[i] * duck * fade * 0.8;
  out[i * 2 + 1] = voice[i] + right[i] * duck * fade * 0.8;
}
for (const { at, name } of CUES) {
  const { gain, wave } = SOUNDS[name];
  const start = Math.round(at * RATE);
  for (let i = 0; i < wave.length && start + i < size; i++) {
    out[(start + i) * 2] += wave[i] * gain;
    out[(start + i) * 2 + 1] += wave[i] * gain;
  }
}

// Same loudness as other web videos. Measured first, then set in one step, so nothing pumps.
const raw = ['-f', 'f32le', '-ar', String(RATE), '-ac', '2', '-i', '-'];
const target = 'loudnorm=I=-16:TP=-1.5:LRA=11';
const { log } = run(['-hide_banner', ...raw, '-af', `${target}:print_format=json`, '-f', 'null', '-'], Buffer.from(out.buffer));
const m = JSON.parse(log.slice(log.lastIndexOf('{')));
run(['-y', '-v', 'error', ...raw, '-af',
  `${target}:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`,
  '-ar', String(RATE), path('mix.wav')], Buffer.from(out.buffer));
console.log(`loudness before ${m.input_i}, peak ${m.input_tp}`);
