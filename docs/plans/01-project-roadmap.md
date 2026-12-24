# Implementation plan: Project roadmap page

- **Page:** 1 of 9 (Homeowners → Property tools)
- **Route:** `/homeowners/project-roadmap`
- **Type:** public website page, using sample data (no login, no backend)
- **Status:** built, waiting for design review

## Changes made while building

- Hero and Build story are one section, `BuildStory.jsx`: the hero drawing itself becomes the finished kitchen.
- `PhaseStack.jsx` is named `AnswerCards.jsx`. `HeroCopy.jsx` was added.
- Also added: `RootLayout.jsx` (scroll position between pages), `FormPage.jsx`, `RouteErrorPage.jsx`,
  `MessagePage.jsx` and `hooks/useMediaQuery.js`.
- Class names are joined with `cn`, shadcn's own package, instead of `clsx` and `tailwind-merge`.
- After the first design review the page moved to the home page look: white and lavender backgrounds,
  blue to purple headlines, soft shadows, and the home photo. Shared styles are the `tp-*` classes in
  `index.css`. This replaces the solid blue sections described below.
- Related tools show a sample on the page instead of linking to the home page. Tools without a page are
  marked "coming soon" in the footer.
- `PermitTag.jsx` was replaced by `DrawingSheet.jsx`. `SectionHeading.jsx` and `SampleRows.jsx` are shared by all tool pages.
- Pilot AI is a sample chat that shows the matching roadmap phase, without the robot picture.
- The statement only fades in (`Statement.jsx`).
- **Skiper UI is no longer used.** Its free license needs a visible credit, so the timeline, the card stack
  and the reading bar are now our own code. Sections 2 to 7 below describe the first plan. Do not add Skiper
  components again without the credit or a Pro license.
- Theme colors are named `--tp-*` and set on `:root`, so popups outside `.tool-page` get them too.

## 1. Goal

A homeowner should understand in one scroll what the Project roadmap does: it shows
what is done, what is under review and what comes next. The main action is **Start planning**
(`/signup`). The second action is **Book a demo** (`/contact`).

This work also sets up the routes, layout and shared components for the other 8 pages.

**Not included:** the other 8 pages, login, a real database, and changes to the home page design.

## 2. Packages

| Package | Version | Why |
|---|---|---|
| `react-router` | `^7.18` | Routes. Version 8 needs Node 22.22+, this machine has Node 20.20. |
| `tailwindcss`, `@tailwindcss/vite` | `^4.3` | Styling for new pages |
| shadcn/ui (via CLI) | current | Button, Badge, Tabs, Accordion |
| `motion` | `^15` | Animation. Import from `motion/react`. |
| `lenis` | `^1.3` | Smooth scroll, tool pages only |
| `@number-flow/react` | `^0.6` | Animated percentage in the progress ring |

The shadcn CLI also adds its own helpers (`clsx`, `tailwind-merge`, and similar).
Do not install `framer-motion`: it is the old name of `motion`, and Skiper code that uses it
will be changed to `motion/react`.

## 3. Folder structure

```text
src/
├── main.jsx                          # mounts the router
├── app/
│   ├── router.jsx                    # every route in one place
│   └── layouts/
│       └── ToolLayout.jsx            # navbar, footer, smooth scroll for tool pages
├── pages/
│   ├── HomePage.jsx                  # home code moved from App.jsx
│   ├── NotFoundPage.jsx
│   └── homeowners/
│       └── ProjectRoadmapPage.jsx    # only puts sections in order
├── features/
│   └── project-roadmap/
│       ├── data.js                   # all text and sample data for this page
│       └── components/
│           ├── RoadmapHero.jsx
│           ├── KitchenBlueprint.jsx
│           ├── BuildStory.jsx
│           ├── RoadmapExplorer.jsx
│           ├── PhaseStack.jsx
│           ├── PilotAnswer.jsx
│           └── RoadmapFaq.jsx
├── components/
│   ├── ui/                           # shadcn components
│   │   └── skiper-ui/                # adapted Skiper components
│   ├── tools/                        # shared by all 9 tool pages
│   │   ├── ToolNavbar.jsx
│   │   ├── ToolFooter.jsx
│   │   ├── RelatedTools.jsx
│   │   └── ToolCta.jsx
│   └── *.jsx                         # existing home components, not moved
├── config/
│   └── homeownerTools.js             # 9 tools: name, icon, path, ready or not
├── lib/
│   └── utils.js                      # cn() helper
└── styles/
    ├── index.css                     # layer order, Tailwind, theme colors
    └── main.css                      # existing styles, rules not edited
```

**Rules for developers**

1. `pages/` files contain no design code. They only arrange sections.
2. Code used by one tool goes in `features/<tool>/`. Code used by two or more goes in `components/`.
3. Text and sample numbers go in `data.js`, not inside components.
4. A new page needs: a feature folder, a page file, a route, and `ready: true` in `homeownerTools.js`.

## 4. Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/contact`, `/signup`, `/admin` | Existing `AdminPage`, same behavior |
| `/homeowners/project-roadmap` | New page, loaded only when opened |
| anything else | Not found page (today unknown paths show the home page) |

`App.jsx` is replaced by `router.jsx` and `HomePage.jsx`. Two parts need care:

- **Feasibility report:** it writes to browser history directly. It will use the router instead,
  and keep the same `?address=...&option=...#feasibility` links so shared links still work.
- **Section links:** the tool page navbar links to home sections such as `/#pricing`.
  The home page must scroll to that section after it loads.

## 5. Styling setup

`main.css` styles plain tags (`header`, `section`, `button`, `p`, `h1`). Without layers these
rules would override Tailwind and break shadcn components.

```css
/* src/styles/index.css */
@layer theme, legacy, base, components, utilities;
@import "tailwindcss/theme.css" layer(theme);
@import "./main.css" layer(legacy);
@import "tailwindcss/utilities.css" layer(utilities);
```

- Tailwind's global reset is **not** imported, because it would change the home page.
  A small reset in `base` applies only inside `.tool-page`.
- `main.css` already uses a variable called `--muted`, and so does shadcn. shadcn colors will be
  set on `.tool-page`. Anything that opens outside it (a popup, for example) needs the same class.
- `main.css` and Tailwind both define an animation called `pulse`. New pages will not use `animate-pulse`.

| Token | Value |
|---|---|
| Text | `#0c1937` |
| Primary | `#424afa` |
| Soft background | `#f6f7ff` |
| Border | `#dfe4f2` |
| Done | `#26ba87` |
| Font | Inter Variable (already in the project) |

Corners stay square, as on the home page.

## 6. Page sections

Sample project: **Maple Lane kitchen remodel**, the same example the home page uses.
Status everywhere on the page: Planning **complete**, Permits **under review**, Work **pending approval**.

| # | Section | What the user sees | Animation |
|---|---|---|---|
| 1 | **Hero** | Heading, one line of text, two buttons, blueprint of the kitchen | Text rises in, blueprint lines draw once |
| 2 | **Build story** | Kitchen stays on screen while 4 steps pass: Planning, Permits, Work, Finish | Scroll turns the blueprint into a finished kitchen. A line links the steps (Skiper 19) |
| 3 | **Roadmap explorer** | Timeline with 3 phases. Selecting one shows its tasks, next inspection and what is blocking it | Active marker slides, details fade and resize |
| 4 | **Phase cards** | Three cards: See what is done, Know what is blocked, Plan what is next | Cards stack on scroll (Skiper 16) |
| 5 | **Pilot AI** | Question "What still needs attention?" with a sample answer | Answer lines appear one by one |
| 6 | **Statement** | One large sentence before the end of the page | Letters come together on scroll (Skiper 31) |
| 7 | **Related tools** | Permit tracker, Payment schedule, Daily logs | Small hover movement |
| 8 | **FAQ and final CTA** | 4 questions, then Start planning | Accordion opens smoothly |

- The build story shows future steps, so it is labelled **Sample project**.
- No invented reviews, customer counts or awards.
- Related tools that are not built yet link to their demo on the home page, not to an empty page.

**Kitchen blueprint:** one SVG drawn in code, with groups for walls, cabinets, counter, sink,
window and lights. Each group has a line version and a filled version, and scroll moves from one
to the other. The hero and the build story use the same component.

## 7. Skiper UI components

| Component | Used for | Changes needed |
|---|---|---|
| Skiper 19 | Line in the build story | New path that fits our layout, brand color, demo content removed |
| Skiper 16 | Phase cards | Takes our cards instead of images, fixed 500px width removed |
| Skiper 31 | Statement | Only the text effect. Words must not break across lines, and screen readers get the full sentence |
| Skiper 89 | Progress ring | Placed bottom **left**, because the Tawk.to chat button is normally bottom right |

- Skiper 31 moved from the hero to the statement. It starts with scattered letters, so the main
  heading would be unreadable when the page opens.
- Skiper 16 and 31 each start their own smooth scroll. That is removed, and `ToolLayout` runs one for the page.
- Files are converted from TypeScript to JSX.
- The license comment stays in each file, and the footer shows an "Animations by Skiper UI" link.
  The free version requires attribution.

## 8. Mobile, accessibility and speed

- **Below 768px:** the build story becomes 4 normal blocks and the cards become a simple list.
- **Reduced motion:** no smooth scroll, stacking or drawing. The finished state shows straight away.
- **Keyboard:** the explorer works with arrow keys, and focus is always visible.
- **Animation:** mostly `transform`, `opacity` and SVG line drawing.
- **Loading:** the page's code is split out, so the home page does not download it.
- **Page title and description:** set for this page.

## 9. Build steps

Each step should work before the next one starts.

| Step | Work | Done when |
|---|---|---|
| 0 | Take "before" screenshots of home, contact and signup at 375, 768 and 1440px | Screenshots saved outside the repo |
| 1 | Install packages, Tailwind, `@/` import path, shadcn, CSS layers | Build passes and the old pages match their screenshots |
| 2 | Add router, move home code, add Not found page | Every existing link, back button and shared report link works |
| 3 | `homeownerTools.js`, `ToolLayout`, navbar, footer | Empty tool page opens at its route |
| 4 | Build all 8 sections **without** scroll animation | Page reads well at 375, 768 and 1440px |
| 5 | Blueprint, build story, Skiper components, progress ring | Scroll is smooth, reduced motion works |
| 6 | Link the page from the home page tool panel and footer | Page can be reached from both |
| 7 | Run the checks below | All pass |

## 10. Checks before design review

- [ ] `npm run build` passes
- [ ] No console errors on any route
- [ ] Home, contact and signup match the "before" screenshots
- [ ] Feasibility: search, change option, refresh, back, open a shared link
- [ ] Home section links work from the home page and from the tool page
- [ ] New page at 375, 768 and 1440px, with no sideways scroll
- [ ] Keyboard only, and reduced motion on
- [ ] Progress ring does not cover the chat button

The project has no automated tests, so these are checked in the browser.

## 11. Risks

| Risk | What we do |
|---|---|
| CSS layers change the home page | Compare screenshots right after step 1, before building anything else |
| A Skiper component does not work well with Vite or our layout | Build the same effect with Motion |
| Too much animation makes the page feel slow | Step 4 gives a complete page first. Remove any effect that hurts scrolling |
| Direct links give 404 after deploy | The host must send all routes to `index.html`. Hosting is not known yet |

## 12. Known issue outside this plan

The signup and contact forms save only in the visitor's own browser (`src/data/adminStorage.js`).
Nothing reaches the team, although the form says "Message received". **Start planning** will send
people to that signup form, so it needs a backend before launch.
