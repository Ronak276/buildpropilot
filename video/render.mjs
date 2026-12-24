/**
 * `npm run render` makes every file the website uses, in public/videos.
 * For trying things out: `npm run render -- [--from 0] [--to 101] [--still 3,8.5] --out out/test.mp4`
 * Frames are drawn in Edge one at a time, so the result never depends on computer speed.
 */
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { copyFileSync, createReadStream, existsSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import ffmpeg from 'ffmpeg-static';
import { chromium } from 'playwright-core';
import { FILM_END, FPS, LINES } from './script.js';

const { values: opt } = parseArgs({
  options: {
    from: { type: 'string', default: '0' },
    to: { type: 'string', default: String(FILM_END) },
    still: { type: 'string' },
    out: { type: 'string' },
    frames: { type: 'string' },
  },
});

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const PAGES = 2;
const SITE = join(ROOT, 'public', 'videos');
const POSTER_AT = 7.6;

async function run(args) {
  const [code] = await once(spawn(ffmpeg, ['-y', '-v', 'error', ...args], { stdio: 'inherit' }), 'close');
  if (code) throw new Error(`ffmpeg stopped with code ${code}`);
}

// A small server for this folder only, because browsers do not load modules from disk.
const server = createServer((req, res) => {
  const file = resolve(join(ROOT, decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (!file.startsWith(ROOT + sep) || !TYPES[extname(file)] || !existsSync(file)) return res.writeHead(404).end();
  res.writeHead(200, { 'content-type': TYPES[extname(file)] });
  createReadStream(file).pipe(res);
}).listen(0, '127.0.0.1');
await once(server, 'listening');

const browser = await chromium.launch({ channel: 'msedge' });
async function openFilm() {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  page.on('pageerror', (error) => { throw error; });
  await page.goto(`http://127.0.0.1:${server.address().port}/video/scenes/index.html`);
  await page.waitForFunction('window.ready');
  return page;
}

// `--frames <folder>` finishes a render that stopped after all its frames were drawn.
const frames = opt.frames ?? mkdtempSync(join(tmpdir(), 'overview-'));
try {
  if (opt.still) {
    opt.out ??= 'out/stills';
    mkdirSync(opt.out, { recursive: true });
    const page = await openFilm();
    for (const t of opt.still.split(',')) {
      await page.evaluate((s) => window.seek(s), Number(t));
      await page.screenshot({ path: join(opt.out, `${t}.jpg`), type: 'jpeg', quality: 90 });
    }
  } else {
    const first = Math.round(opt.from * FPS);
    const total = Math.round(opt.to * FPS) - first;
    let next = 0;
    if (!opt.frames) await Promise.all(
      Array.from({ length: PAGES }, async () => {
        const page = await openFilm();
        while (next < total) {
          const i = next++;
          await page.evaluate((s) => window.seek(s), (first + i) / FPS);
          await page.screenshot({ path: join(frames, `${String(i).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 95 });
          if (i % 150 === 0) console.log(`frame ${i} of ${total}`);
        }
      })
    );
    const sound = fileURLToPath(new URL('./audio/out/mix.wav', import.meta.url));
    const encode = async (out, height, crf, captionSize) => {
      // Subtitles are part of the picture, so they look the same on every device.
      const from = Number(opt.from);
      const said = LINES.filter(({ at, until }) => until > from && at < Number(opt.to));
      const page = await openFilm();
      const pictures = [];
      for (const { id, text } of said) {
        const path = join(frames, `${captionSize}-${id}.png`);
        await page.evaluate(([words, size]) => window.showCaption(words, size), [text, captionSize]);
        await page.screenshot({ path, omitBackground: true });
        pictures.push('-i', path);
      }
      await page.close();
      const overlays = said.map(({ at, until }, i) =>
        `[v${i}][${i + 2}:v]overlay=enable='between(t,${(at - from).toFixed(2)},${(until - from).toFixed(2)})'[v${i + 1}]`);
      const filters = [
        '[0:v]scale=in_range=full:in_color_matrix=bt601:out_range=tv:out_color_matrix=bt709,format=yuv420p[v0]',
        ...overlays,
        `[v${said.length}]scale=-2:${height},format=yuv420p[film]`,
      ].join(';');
      await run([
        '-framerate', String(FPS), '-i', join(frames, '%05d.jpg'), '-ss', opt.from, '-i', sound, ...pictures,
        '-filter_complex', filters, '-map', '[film]', '-map', '1:a', '-t', String(total / FPS),
        '-c:v', 'libx264', '-preset', 'medium', '-crf', String(crf),
        '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
        '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', join(frames, 'film.mp4'),
      ]);
      copyFileSync(join(frames, 'film.mp4'), out); // Only a finished film replaces the old one.
    };
    if (opt.out) {
      mkdirSync(resolve(opt.out, '..'), { recursive: true });
      await encode(resolve(opt.out), 1080, 20, 'small');
    } else {
      mkdirSync(SITE, { recursive: true });
      await encode(join(SITE, 'overview-1080.mp4'), 1080, 21, 'small');
      await encode(join(SITE, 'overview-720.mp4'), 720, 24, 'large');
      const poster = join(frames, `${String(Math.round(POSTER_AT * FPS)).padStart(5, '0')}.jpg`);
      await run(['-i', poster, '-vf', 'scale=1280:-2', '-quality', '82', join(SITE, 'overview-poster.webp')]);
    }
    console.log('saved', opt.out ?? SITE);
  }
} finally {
  rmSync(frames, { recursive: true, force: true });
  await browser.close();
  server.close();
}
