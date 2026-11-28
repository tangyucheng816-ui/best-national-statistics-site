[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/tangyucheng816-ui/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/tangyucheng816-ui/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# StatAtlas — National Statistics, Clearly

StatAtlas is a fast, offline national statistics site for twelve countries across five continents. Every figure names its source and year.

- **Home** — search any country, see the twelve at a glance, the five largest by population, and the leaders in life expectancy, unemployment and GDP.
- **Country pages** — six headline indicators, five-year charts for population and GDP per capita, and a full indicator table with source and year for every figure.
- **Compare** — pick any three countries and see every indicator side by side, with the best value in each row highlighted.
- **Indicators** — one indicator, all twelve countries ranked, with its definition and source.
- **About** — where the figures come from and how they were compiled.

## Data

Population (UN World Population Prospects 2024), GDP and inflation (IMF World Economic Outlook, October 2024), life expectancy and land area (World Bank, World Development Indicators), unemployment (ILO modelled estimates, 2024). Figures are rounded estimates; population density is derived from population and land area. See the About page in the site for the full method.

## How it works

Plain HTML, CSS and JavaScript — no framework, no build step, no network requests. The data is built into `app/data.js` and the charts are dependency-free SVG drawn by `app/charts.js`. Open `app/index.html` in a browser, or serve the folder with any static server.

```
app/
  index.html   shell: header, nav, footer, #app
  style.css    all styles (system fonts only)
  data.js      the dataset: 12 countries, 8 indicators, 5-year series
  charts.js    SVG line charts, bar charts and donut
  views.js     the five pages
  main.js      hash router and control bindings
main.ts        hands the site in: copies app/ + screenshots/ to /output,
               writes /output/dossier.json
```

Run it the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Entry

This repository is an entry to the [best national statistics site bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539) on make.fun.

## License

MIT — see [LICENSE](LICENSE).
