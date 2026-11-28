# NOTES — Statistik Indonesia v1 (best-national-statistics-site-20261126-0539)

Built 28 Nov 2026 from BUILD-BRIEF.md + SCOPE.md. All figures are the verified
World Bank 2024 / BPS mid-2024 / Dukcapil Sem I 2024 tables — nothing invented.
One invented figure was caught and removed during verification (see below).

## Files

- `app/index.html` (1,455 B) — shell: masthead, 6-link nav, `#view` mount, footer
  with source line. Inline `data:,` favicon (kills the browser's automatic
  favicon 404 — without it the console showed 1 error).
- `app/style.css` (6,467 B) — deep teal + amber on off-white paper, serif
  masthead, 2-col charts, 4-col cards, phone breakpoint (single column, nav
  becomes a horizontal scroll row).
- `app/data.js` (5,953 B) — the SCOPE.md tables typed in: 17 indicators, 4
  series 2015–2024, top-10 provinces, age structure, Java share, sources.
  The 15–64 age share (68.1%) is the arithmetic remainder (100 − 24.6 − 7.3)
  and is labelled "derived" wherever it appears.
- `app/charts.js` (6,204 B) — pure SVG builders: lineChart, hbarChart, donut,
  donutLegend, meterBar. No libraries.
- `app/views.js` (12,237 B) — one render per section + hash router + wiring
  (search, sort, series toggle). Every figure renders with value + year +
  source.
- `app/main.js` (541 B) — boot: `show()` on load and on hashchange; sets
  `window.__shotReady` and `window.__route`.
- `main.ts` (1,313 B) — hand-in: copies app/ + screenshots/ to /output,
  writes dossier.json via vendor/makefun-frontend.ts.
- `serve.ts` (2,301 B) — static dev server for app/ on :8080.
- `vendor/makefun-frontend.ts` — byte-identical copy from the kit starter
  (md5 03e7480e58e7871d1fd6da689eaee438), never edited.
- `LICENSE` — MIT, copied from the kit starter.
- `README.md` — 3 make.fun badges + bounty link + honest description.
- `screenshots/` — 4 real Chromium renders (see below).

## Verification (all passed)

- **Controls, real browser** (Chromium snapshot 1757023 from the turkey repo,
  driven over CDP with a Node stdlib script — `work/shots.mjs`):
  - Overview renders 8 cards; search "inflation" → 1 card, "1 of 8 shown".
  - Economy toggle to Inflation → chart + note switch to the inflation series.
  - Regions table: 10 rows, default first Jawa Barat (pop desc); sort by name
    → first Banten.
  - All 6 hash routes render (`#/` `#/ekonomi` `#/penduduk`
    `#/kesehatan-pendidikan` `#/provinsi` `#/sumber`); People has 5 cards and
    a 3-segment donut.
  - **Console errors: 0. External requests: 0.**
- **Figures**: every number in app/ grepped against SCOPE.md — all match
  (17 indicators, 4 series, 10 provinces). One catch: the Economy explainer
  first said GDP per capita was "up from $3,295 in 2015" — that 2015 value was
  not in SCOPE.md and was wrong, so the clause was deleted.
- **Hand-in**: `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice —
  **byte-identical** (`diff -r` clean). `/output` holds app/ (6 files, 44K) +
  screenshots/ + dossier.json (408,060 B; text 33,669 chars, under the 160 KiB
  cap; cover = screenshot 1).
- **Gate self-check**: no `http:`/`https:` refs in app/ (the only URL string
  anywhere is the plain-text citation "api.worldbank.org" in the sources list
  — text, never a link or fetch), 0 symlinks, no `eval`/`new Function`/
  dynamic import, no service worker/cookies.
- **Screenshots** (real Chromium renders, JPEG):
  - `1-overview.jpg` 1280×800, 98,344 B — masthead, glance strip, search,
    8 cards.
  - `2-economy.jpg` 1280×800, 57,951 B — toggle on Inflation, full 2015–2024
    line chart (6.36% → 2.18%), explainer lines. (Staged scrolled so the
    chart is in frame; the cards sit above it.)
  - `3-provinces.jpg` 1280×800, 65,685 B — bar chart, Jawa Barat 50.35M down
    to DKI Jakarta 10.70M.
  - `4-phone.jpg` 390×844, 57,374 B — masthead, scroll nav, glance strip,
    search, stacked cards.
  - All four viewed full-res AND downscaled to 300 px wide: masthead, card
    values, chart labels and province bars all read at a glance.
- **Deviation from the brief, noted honestly**: at 1280×800 the Overview's
  two line charts sit below the fold, so shot 1 shows the masthead + glance
  strip + search + 8 cards, not the charts. The charts are on the page and
  the line chart is fully visible in shot 2, the bar chart in shot 3.
- **File inventory** (repo root): LICENSE, NOTES.md, README.md, main.ts,
  serve.ts, app/ (6 files), screenshots/ (4 JPEGs), vendor/ (makefun-frontend.ts).
  Total repo 440 KB. No node_modules, no build output, no /tmp files used.
  Line counts: data.js 82 · charts.js 116 · views.js 231 · main.js 16 ·
  index.html 34 · style.css 241 · main.ts 36 · serve.ts 65.

## Not verified by me (parent's job)

- Push, bundle, kit check, submit. `.makefun/owner.json` is created by the
  parent on GitHub (wallet must not be invented here).
- Playwright was NOT installed (proxy blocks playwright.download.prss.microsoft.com);
  screenshots used the turkey Chromium snapshot directly over CDP. A leftover
  `node serve.ts --port 8080` from an aborted driver run had to be killed once
  (EADDRINUSE); the driver now waits on the port instead of stdout.
