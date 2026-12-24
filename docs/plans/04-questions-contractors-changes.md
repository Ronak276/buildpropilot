# Questions & approvals, Contractor onboarding and Change orders

- **Status:** built, waiting for design review. All 9 homeowner tool pages now exist.

| Page | Route | Sections |
|---|---|---|
| Questions & approvals | `/homeowners/questions-approvals` | Tile wall you can change, sample inbox, question or sample, four habits, sign up, FAQ |
| Contractor onboarding | `/homeowners/contractor-onboarding` | ID badge that turns over, contractor table, insurance slider, three documents, FAQ, sign up |
| Change orders | `/homeowners/change-orders` | Reserve gauge with changes to try, sample document, three answers, two stories, sign up, FAQ |

- Text and sample numbers are in `data.js` in each folder under `src/features/`.
- Insurance tracking is only in the Brokerage plan (see `PricingSection.jsx`). The page says so in the FAQ and next to the sign-up button.
- All contractors, prices and notes are samples.
