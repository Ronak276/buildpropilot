# Overview video

Makes the film behind "Watch overview". This folder is not part of the website build.
The full plan is in `docs/plans/05-overview-video.md`.

| To change | Edit | Then run |
|---|---|---|
| Words, timing, subtitles | `script.js` | `npm run voice -- <line id>`, `npm run sound`, `npm run render` |
| Music and effects | `audio/sounds.mjs`, `CUES` in `script.js` | `npm run sound`, `npm run render` |
| Pictures | `scenes/` | `npm run render` |

`npm run render` alone writes the files the website uses to `public/videos/`. It takes several minutes.

First time: `npm install` here (about 500 MB), then `npm run voice`. The first run also downloads the voice (92 MB). Microsoft Edge must be installed.

- A short part as a test: `npm run render -- --from 27 --to 30 --out out/test.mp4`
- Single frames (without subtitles), much faster while designing: `npm run render -- --still 3,8.5,20 --out out/stills`

`npm run sound` stops with a message if a line speaks past its `until` time in `script.js`.

Every scene has `draw(t)`, which draws the exact moment `t` in seconds. Do not use CSS animations or timers: the renderer would miss them.

Tools: ffmpeg (GPL) and the Kokoro voice (Apache 2.0). Both are used here only and are not shipped with the site.
