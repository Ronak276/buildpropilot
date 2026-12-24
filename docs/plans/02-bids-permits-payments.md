# Bid comparison, Permit tracker and Payment schedule

- **Status:** built, waiting for design review
- **Rule for these pages:** simple sections, a different layout on each page, one short animation in each hero, rows that change color when clicked (`RowTab`)

| Page | Route | Sections |
|---|---|---|
| Bid comparison | `/homeowners/bid-comparison` | Two price bars, clickable price table, 3 steps, questions to ask, FAQ |
| Permit tracker | `/homeowners/permit-tracker` | Application sheet, 4 clickable stages, comments on the drawing, while you wait, FAQ |
| Payment schedule | `/homeowners/payment-schedule` | Kitchen that builds itself, clickable milestones, reserve example, 4 checks, FAQ |

## Where things are

- Page order: `src/pages/homeowners/`
- Sections, text and sample numbers: `src/features/<tool>/`. Edit `data.js` to change text or prices.
- Shared by all tool pages: `HeroText`, `RowTab`, `Reveal`, `Money`, `ToolFaq`, `MoreTools`, `SampleRows` and `KitchenBlueprint` in `src/components/tools/`

## Adding the next tool page

1. Create `src/features/<tool>/` with `data.js` and `components/`.
2. Create the page in `src/pages/homeowners/`.
3. Add a `toolPage(...)` line in `src/app/router.jsx`.
4. Set `ready: true` in `src/config/homeownerTools.js`. Links appear on their own.

All names and amounts are sample data. The $1,900 installation price and the split of each quote were made up for the example.
