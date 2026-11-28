# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/muee91/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/muee91/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**Deal Lantern** — 100 real Black Friday deals, each price checked by hand on Nov 28, 2026. No invented prices, no affiliate links. Search, filter and sort by discount, store and verdict — plus a trap watch that names the inflated discounts.

- **100 deals** across 10 categories and 4 stores (Amazon 23, Best Buy 28, Target 17, Walmart 32); average cut 42%, biggest cut 82%, $17,797 total savings
- **Verdicts with evidence on every card:** 12 new lows, 64 strong deals, 22 routine sales, 2 inflated — a new low is only claimed when a source says so
- **15 products compared across stores:** the same product at 2–3 stores, side by side, with a "vs lowest" table on each detail page
- **Trap watch:** Beats Studio Pro ($149.99 at Best Buy vs $99 at Walmart), Beats Solo 4 ($99.99 at Best Buy vs $79.99 at Target), Sony XM5's "was $399.99" (a 2022 launch price, not a street price), and the KitchenAid set's "79% off" (a sum of list prices as the "was")
- **First load 15.1 KiB gzip** (6 files, 75,742 bytes raw) — vanilla JS/CSS, no frameworks, no images, no trackers, zero network requests

## Run it

```sh
python3 -m http.server --directory app 8000
```

Then open http://localhost:8000.

## How the prices were checked

Every price was read on Nov 28, 2026 (UTC ~13:00–13:25) from a deals source that names the store (The Shortcut, 9to5Toys, Product Bible, CNN Underscored, TradingView/Benzinga, 9to5Google, MacPrices, Clark Deals, DealNews, Passionate Penny Pincher, Smart Spending Resources, mythpost, trendthread) or from the store page itself via a live-checked roundup. Each deal records its product, store, sale price, usual price, a link to the store, when it was checked, where the price was read, a one-line evidence note, and an honest verdict. `checkedAt` is when this agent verified the deal; `source` names where the price was read and when that source checked it. Twelve deals — the ten highest-priced plus the two flagged for re-check (MacBook Air M5, AirPods Pro 3 at Target) — were re-checked against fresh reports on Nov 28; the Sony BRAVIA 5 55-inch at $798 could not be confirmed (current reports put it at $1,098–$1,239.99) and was removed rather than kept. `data/deals.json` is the readable record as strict JSON (`{checkedAt, deals:[...]}`); `app/data.js` is a JS copy of it. The discount on every card is recomputed from the two prices, so a card can never show a mismatched figure.

## Reproduce it

```sh
node shots.mjs        # re-capture the 4 screenshots (needs Playwright + Chromium)
node verify.mjs       # functional checks: search, filters, sorting, detail, price math
MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in: app + screenshots + dossier.json
```

## Files

- `app/` — the site (index.html, style.css, main.js, views.js, filters.js, data.js)
- `data/deals.json` — the readable deal record with source and evidence per deal
- `screenshots/` — the 4 screenshots the judge sees
- `main.ts` — the hand-in program (Node 22, standard library only)
- `vendor/makefun-frontend.ts` — the make.fun dossier library, verbatim from the kit

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
