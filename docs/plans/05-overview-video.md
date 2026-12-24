# Overview video

- **Status:** built, waiting for design review. "Watch overview" plays the full film (101 seconds).

## Changed while building

- The chapter list and sign-up button beside the video were removed at the owner's request. The player is only the video; "Create your account" appears when it ends.
- Subtitles are part of the picture instead of a separate file, so they look the same on every device. The phone version has larger ones.
- "Watch overview" in the hero is now a full-size button.
- The film also plays in its own section below the hero (`src/components/VideoSection.jsx`): it grows while scrolling, starts by itself without sound, and restarts with sound on a click.
- Final times are in `video/script.js`. The table below is the original plan.
- **Where it plays:** the "Watch overview" button in the home page hero.
- **Goal:** a visitor understands what BuildProPilot does in under two minutes, then creates an account.

## What changes for the visitor

Today "Watch overview" opens five slides with two photos (`type: 'tour'` in `ViewerDialog.jsx`).
It will open a real video with sound, subtitles and chapters, and a sign-up button at the end.

## The video

About 105 seconds, 1920 × 1080, 30 frames per second, English voice.

| # | Time | Chapter | On screen |
|---|---|---|---|
| 1 | 0:00–0:05 | Intro | The logo builds itself from its three blue shapes, then the name appears. Short logo sound. |
| 2 | 0:05–0:27 | Check feasibility | Address typed → lot found → setbacks drawn → addition and backyard home compared → rough costs → report ready |
| 3 | 0:27–0:34 | Your dashboard | Zoom out from the report to the full dashboard with all modules |
| 4 | 0:34–0:49 | Plan | Project roadmap, Bid comparison, Permit tracker |
| 5 | 0:49–1:04 | Daily work | Daily briefing, Daily logs, Questions & approvals |
| 6 | 1:04–1:19 | Money and contractors | Payment schedule, Contractor onboarding, Change orders |
| 7 | 1:19–1:34 | For agents | Address & zoning, Build options, Cost & return, Property shortlist, Property reports |
| 8 | 1:34–1:45 | Get started | Large logo, "Create your account" |

Times may move by a second or two to fit the recorded voice. The chapter file is updated to match.

### Voice script

1. Plan your next home project with BuildProPilot.
2. What can you build on your property? Start with the address. See the lot, how far to stay from each property line, and the layouts that could fit. Then compare rough costs side by side, and get one clear report. Always confirm local rules before you build.
3. Once you have a plan, everything lives on one dashboard. Homes, costs, permits and people.
4. Project roadmap shows each stage and what comes next. Bid comparison shows what a quote leaves out. And permit tracker follows your application, from submitted to approved.
5. Start the day with a short briefing. Daily logs show the work done while you were away. And questions and approvals stay together, so you decide before anything is ordered.
6. Payment schedule matches each payment to finished work. Contractor onboarding keeps documents and insurance dates in view. And change orders show the cost of an extra before you say yes.
7. Working with buyers? Check zoning, compare build options, test cost and return, and keep a shortlist. Then give each client a clear property report.
8. Know what is possible before you spend. Create your account today.

### Look

- **Brand:** `public/buildpropilot-logo.svg`, never redrawn. Large in scenes 1 and 8, small in the top left corner in between.
- **Colours and font:** Inter and the site colours: ink `#0c1937`, blue `#424afa`, purple `#7940ef`, light `#f6f7ff`. Square corners, as on the site.
- **Dashboard:** side menu from `DOCK_LABELS` and values from `FEATURES` in `src/data/features.js`, so the video and the site show the same examples.
- **Movement:** a cursor opens a module, the view zooms in, one line explains it. One idea on screen at a time.
- **Phones:** the main line in each scene is at least 72 px high in the 1080p frame, so it stays readable on a phone.
- **Subtitles:** the bottom 16% of the frame stays free of important content.

### Sound

- **Voice:** Kokoro, a free, open-source voice that runs on this computer.
- **Music:** a quiet background track made with our own script, so there is no music licence to manage. It gets quieter while the voice speaks.
- **Effects:** logo sound, soft clicks and a short "done" sound when the report is ready.

### What the video must not claim

- A small "Sample data" label stays visible in scenes 2 to 7. The dashboard is a designed example, not a recording of a live account.
- No "free trial", discounts, customer numbers or reviews.
- Plan limits are shown in small text: Daily briefing is in Pro Agent and Brokerage, contractor insurance tracking is in Brokerage. Check both against `PricingSection.jsx` before the final render.

## The player

- Opens in a dialog and starts with sound, because the visitor pressed the button. If the browser still blocks it, the play button is shown.
- Play, pause, volume and full screen are the browser's own video controls, which already work with keyboards and phones.
- Chapter buttons are beside the video on desktop and below it on phones. Clicking one jumps to that time; the current one is highlighted.
- When the video ends: "Create your account" (goes to `/signup`) and "Watch again".
- Closing stops the sound and returns focus to "Watch overview".
- The video downloads only after the button is pressed, so the home page stays fast.
- The timed sign-up popup already waits while a dialog is open, so it will not interrupt the video.
- If the video cannot load: a short message and the sign-up button, not an empty box.

## Files

```
public/videos/
  overview-1080.mp4        desktop, target 12 MB or less
  overview-720.mp4         phones, target 6 MB or less
  overview-poster.webp     picture shown while loading
  overview-en.vtt          subtitles

src/config/overviewVideo.js          file paths and chapter times
src/components/OverviewVideo.jsx     dialog, player, chapters, end screen

video/                               makes the video; not part of the website build
  README.md                          how to change the script and render again
  script.js                          voice lines, scene times, subtitles (single source)
  scenes/                            one file per scene, plus shared dashboard and cursor
  audio/                             music and effects script
  render.mjs                         frames + sound → the files in public/videos
```

Changed files:

- `src/pages/HomePage.jsx`: `onOpenTour` opens `OverviewVideo`.
- `src/components/ViewerDialog.jsx`: remove the old `tour` slides and the `onExplorePlatform` prop. Sign-up, demo and processing stay as they are.
- `src/data/features.js`: remove `TOUR_INDICES`, which nothing else uses.

The hero button itself does not change. No package is added to the website's `package.json`.

## How the video is made

1. Each scene is a web page that can be set to any exact moment.
2. A script opens it in Edge, moves forward one frame at a time and saves each frame. This keeps movement smooth even on a slow computer.
3. ffmpeg joins the frames, voice, music and effects into the MP4 files.

Frames and other temporary files stay outside the project. Only the final files are kept.

### Downloads needed (once, on this computer only)

| Tool | Use | Before downloading |
|---|---|---|
| ffmpeg | Joins frames and sound | Tell the owner the source, file and size, and check the licence |
| Kokoro voice | Reads the script | Same |

The render script also uses `playwright-core` to control Edge. The `video/` folder gets its own `package.json` for it, separate from the website.

## Steps

| Step | Work | Done when |
|---|---|---|
| 1. Setup | Approve and download the two tools; make a 3-second test video | The test plays with sound |
| 2. Preview | Scenes 1 and 2 with voice, music and subtitles (0:00–0:27) | **Owner approves the voice and look** |
| 3. Dashboard | Scene 3 and the shared dashboard, cursor and zoom | Still pictures match the site |
| 4. Modules | Scenes 4 to 8 | Every module in the table appears and is named by the voice |
| 5. Full video | Render both sizes, subtitles and poster | File sizes are within target; **owner approves** |
| 6. Player | `OverviewVideo.jsx`, chapters, end screen; remove the old slides | "Watch overview" plays the video |
| 7. Checks | List below | All pass |

Steps 3 to 5 start only after the preview is approved, so a change of voice or style never means redoing the full video.

## Checks

- Voice, subtitles and picture match at the start, middle and end. No sound is cut off or distorted.
- Every number matches `features.js`. Spelling and plan limits are correct.
- Player at 360, 375, 768, 1024, 1440 and 1920 px: nothing cut off, no sideways scrolling.
- Chapters, end screen, close button, Escape and keyboard focus work. Sound stops on close.
- No video file is requested before the button is pressed.
- The sign-up, demo and feasibility dialogs still work after the old slides are removed.
- `npm run build` passes and does not include the `video/` folder.
- Play once on a real iPhone and a real Android phone (owner), as this computer can only check phone sizes in a browser.

## Needed from the owner

1. Permission to download ffmpeg and Kokoro.
2. Approval of the voice script above, or changes to it.
3. Optional: screenshots of a real dashboard, if one exists elsewhere. They would replace the designed one.
