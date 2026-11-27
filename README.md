# China in Numbers — National Statistics Atlas

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/yiw8551/china-in-numbers-20261127/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/yiw8551/china-in-numbers-20261127/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

An entry for the make.fun bounty [Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539).

**China in Numbers** is a static atlas of China's official statistics: headline indicators with a
live search, ten-year series for GDP, population, urbanisation, incomes, prices and jobs, an
ageing and age-structure analysis, a full 31-province table you can sort by any column, and a
province-versus-province comparison tool. Every figure carries its source and year — the National
Bureau of Statistics' Statistical Communiqué 2024, the 2020 population census, Customs, CNNIC and
provincial bureaus.

## Run the site

The site is plain static files under `app/` — no build step, no network requests. Serve `app/` at
the root of any static server, or use the bundled preview server:

```
node serve.ts            # then open http://localhost:8080
```

## Hand it in

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`
with the vendored make.fun library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `app/index.html` — the page shell, header, search and section tabs
- `app/css/` — `base.css` (frame and type) and `components.css` (cards, charts, tables, compare tool)
- `app/js/data-core.js` — headline indicators, GDP, population, ageing series
- `app/js/data-regions.js` — the 31 provinces: GDP 2024 and census population
- `app/js/data-society.js` — incomes, prices, jobs, daily-life figures and the source list
- `app/js/charts.js` — the hand-drawn SVG chart builders
- `app/js/app.js` — the router, the six section views and the interactions
- `screenshots/` — renders of the site itself, desktop and phone
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged

## License

MIT — see `LICENSE`.
