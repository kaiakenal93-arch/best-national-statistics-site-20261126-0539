[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/kaiakenal93-arch/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/kaiakenal93-arch/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Statistik Indonesia — Indonesia in Numbers

Built for the make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) ($50 in USDC).

A national statistics site for Indonesia: 17 headline indicators, four ten-year series (2015–2024) and the ten largest provinces — vanilla JavaScript + CSS, no framework, no external assets, charts drawn as inline SVG from the data.

## What is on the site

- **Overview** — 8 headline cards (population, GDP, GDP per capita, growth, inflation, unemployment, poverty, life expectancy), GDP-growth and population line charts, and a search box that filters the indicator cards.
- **Economy** — GDP, per-capita, growth, inflation and trade cards, plus a series toggle that switches the line chart between GDP growth, inflation and GDP in US$ billions.
- **People** — population, growth, urban share and age structure (donut), population series chart, literacy and internet cards.
- **Health & Education** — life expectancy, infant mortality, literacy and internet users, with meter bars.
- **Regions** — horizontal bar chart and a sortable table of the top 10 provinces by population (BPS, mid-2024), with Java's 55.93% share noted.
- **Sources & methods** — every source listed, the ILO-modelled unemployment note, and why no debt figure is shown.

## Data

All figures are published statistics, each shown with its source and year:

- **World Bank Open Data** (accessed 28 Nov 2026; dataset last updated 2026-11-11) — headline indicators and series, 2024 unless noted (literacy is 2020, the latest value published).
- **BPS — Statistics Indonesia** — provincial populations, mid-2024.
- **Dukcapil** — Java's 55.93% population share, Semester I 2024.

Unemployment (3.30%) is the World Bank's ILO modelled estimate; BPS's own open-unemployment rate (4.91%, Aug 2024) is a different measure and is never mixed in. The 15–64 age share (68.1%) is the arithmetic remainder of the two published age shares and is labelled as derived.

## Run it

```sh
node serve.ts        # http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts   # hand in to out/
```

## Verification

- `node serve.ts` serves the site; every nav link, the indicator search, the province table sort and the economy chart toggle were exercised in a real browser.
- 0 console errors, 0 external requests.
- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice is byte-identical.
- 4 screenshots, each ≤ 256 KiB, all real browser renders (see NOTES.md).

