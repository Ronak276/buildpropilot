/** Reads every line in script.js aloud: `npm run voice`. Writes audio/out/<id>.wav. */
import { mkdirSync } from 'node:fs';
import { KokoroTTS } from 'kokoro-js';
import { LINES, VOICE } from '../script.js';

const out = new URL('./out/', import.meta.url);
mkdirSync(out, { recursive: true });

const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {
  dtype: 'q8',
  device: 'cpu',
});

const only = process.argv.slice(2);
for (const { id, text, say } of LINES) {
  if (only.length && !only.includes(id)) continue;
  const audio = await tts.generate(say ?? text.replace('\n', ' '), { voice: VOICE });
  await audio.save(`${decodeURIComponent(out.pathname).replace(/^\/(\w:)/, '$1')}${id}.wav`);
  console.log(id, `${(audio.audio.length / audio.sampling_rate).toFixed(2)}s`);
}
