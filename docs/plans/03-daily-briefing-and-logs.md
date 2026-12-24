# Daily briefing and Daily logs

- **Status:** built, waiting for design review
- **Rule:** more text than the earlier pages, and two clear places to sign up

| Page | Route | Sections |
|---|---|---|
| Daily briefing | `/homeowners/daily-briefing` | Sunrise hero, three sample mornings, sources, with and without, FAQ, sign up |
| Daily logs | `/homeowners/daily-logs` | Clickable day dashboard, clickable week, problem and approval, what a log holds, sign up, FAQ |

- Both pages tell the same sample week. If you change a day in one `data.js`, change the other too.
- `SignupPanel` in `src/components/tools/` is new and can be used on later pages.
- The daily briefing is not in the Homeowner plan (see `PricingSection.jsx`). The page says so in the FAQ and next to the sign-up button. Update both if the plans change.
