# Fig Dashboard

A self-contained Daily CEO Dashboard for tracking body, content, business growth, money/admin, and weekly review metrics.

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Validate

Run the dependency-free static validator:

```bash
python3 scripts/validate_static.py
```

## What it tracks

- Body / Energy habits, including gym, water, Walk Milo, steps, protein, calories, sleep, and morning weight
- Content / Visibility posts separated by Velvetstar, Tatty, and Personal IG / Big Dick Fig
- Business needle movers, including creator outreach and affiliate outreach goals
- Money / CEO Control inputs for revenue, sales, signups, taxes, debt, and expenses
- Daily CEO Score out of 10, calculated from Body, Content, Business Growth, Money/Admin, and Mindset/Clarity
- Weekly progress bars, streaks, brand posting totals, and weekly review notes

All data is saved in browser localStorage. Use the Export JSON and Import JSON controls in the sidebar to back up or move your dashboard data.
