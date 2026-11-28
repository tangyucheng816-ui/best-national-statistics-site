// StatAtlas views — every page as a pure function returning HTML.
// Data comes from data.js, charts from charts.js. Nothing here fetches.

import {
  COUNTRIES, INDICATORS, YEARS, countryBySlug, indicatorById, rankedBy,
  seriesOf, totalPopulationMillions, valueOf,
} from './data.js';
import { barChart, donut, lineChart } from './charts.js';

const WORLD_POP_MILLIONS = 8200;

export function formatValue(indicatorId, value) {
  switch (indicatorId) {
    case 'population': return `${value.toLocaleString('en-US')} million`;
    case 'gdp': return `$${value.toLocaleString('en-US')} bn`;
    case 'gdpPerCapita': return `$${value.toLocaleString('en-US')}`;
    case 'lifeExpectancy': return `${value.toFixed(1)} years`;
    case 'unemployment': return `${value.toFixed(1)}%`;
    case 'inflation': return `${value.toFixed(1)}%`;
    case 'area': return `${value.toLocaleString('en-US')} km²`;
    case 'density': return `${value.toLocaleString('en-US')} / km²`;
    default: return String(value);
  }
}

function shortValue(indicatorId, value) {
  switch (indicatorId) {
    case 'population': return `${value.toLocaleString('en-US')}M`;
    case 'gdp': return `$${value.toLocaleString('en-US')}bn`;
    case 'gdpPerCapita': return `$${value.toLocaleString('en-US')}`;
    case 'lifeExpectancy': return `${value.toFixed(1)}`;
    case 'unemployment': return `${value.toFixed(1)}%`;
    case 'inflation': return `${value.toFixed(1)}%`;
    case 'area': return `${value.toLocaleString('en-US')}`;
    case 'density': return `${value.toLocaleString('en-US')}`;
    default: return String(value);
  }
}

function countryCard(country) {
  const pop = valueOf(country, 'population');
  const gdpPc = valueOf(country, 'gdpPerCapita');
  const life = valueOf(country, 'lifeExpectancy');
  return `<article class="card country-card" data-search="${country.name.toLowerCase()} ${country.region.toLowerCase()} ${country.capital.toLowerCase()}">
    <a href="#/country/${country.slug}" class="card-link">
      <div class="card-top"><span class="code-badge">${country.code}</span><span class="region">${country.region}</span></div>
      <h3>${country.name}</h3>
      <p class="capital">Capital: ${country.capital}</p>
      <dl class="card-stats">
        <div><dt>Population</dt><dd>${shortValue('population', pop)}</dd></div>
        <div><dt>GDP per capita</dt><dd>${shortValue('gdpPerCapita', gdpPc)}</dd></div>
        <div><dt>Life expectancy</dt><dd>${shortValue('lifeExpectancy', life)} yrs</dd></div>
      </dl>
    </a>
  </article>`;
}

function sourceNote(indicator) {
  return `<p class="source-note">Source: ${indicator.source}, ${indicator.year}.</p>`;
}

export function renderHome() {
  const totalPop = totalPopulationMillions();
  const share = totalPop / WORLD_POP_MILLIONS;
  const topPop = rankedBy('population').slice(0, 5);
  const topLife = rankedBy('lifeExpectancy').slice(0, 3);
  const lowUnemp = rankedBy('unemployment', false).slice(0, 3);
  const topGdp = rankedBy('gdp').slice(0, 3);

  const leaderList = (rows, indicatorId, title) => `<section class="leader">
    <h3>${title}</h3>
    <ol>${rows.map((row, i) => `<li><span class="rank">${i + 1}</span><a href="#/country/${row.country.slug}">${row.country.name}</a><span class="leader-value">${shortValue(indicatorId, row.value)}</span></li>`).join('')}</ol>
  </section>`;

  return `
  <section class="hero">
    <p class="eyebrow">National statistics, clearly</p>
    <h1>Every country's numbers,<br>in one place.</h1>
    <p class="lede">Population, GDP, life expectancy, jobs and prices for twelve countries — each figure labelled with its source and year, and charted over five years. No account, no tracking, no network needed.</p>
    <div class="search-box">
      <label for="search">Search countries</label>
      <input id="search" type="search" placeholder="Try “Japan”, “Africa”, or “Berlin”…" autocomplete="off">
    </div>
  </section>

  <section class="glance">
    <div class="glance-stat"><span class="big">${COUNTRIES.length}</span><span class="label">countries covered</span></div>
    <div class="glance-stat"><span class="big">${INDICATORS.length}</span><span class="label">indicators per country</span></div>
    <div class="glance-stat"><span class="big">${(totalPop / 1000).toFixed(2)} bn</span><span class="label">people covered</span></div>
    <div class="glance-donut">${donut({ share, label: `Covered population is ${(share * 100).toFixed(1)} percent of the world` })}<span class="label">of the world's ~8.2 billion people</span></div>
  </section>

  <section class="panel">
    <h2>Largest by population</h2>
    ${barChart({ rows: topPop.map((row) => ({ label: row.country.name, value: row.value })), format: 'int', label: 'Five largest countries by population, 2024' })}
    ${sourceNote(indicatorById('population'))}
  </section>

  <section class="leaders">
    ${leaderList(topLife, 'lifeExpectancy', 'Longest lives')}
    ${leaderList(lowUnemp, 'unemployment', 'Lowest unemployment')}
    ${leaderList(topGdp, 'gdp', 'Largest economies')}
  </section>

  <section>
    <h2>All countries</h2>
    <p class="section-intro">Twelve countries across five continents. Pick one for its full profile, five-year charts and sources.</p>
    <p id="no-results" class="no-results" hidden>No country matches that search.</p>
    <div class="grid" id="country-grid">${COUNTRIES.map(countryCard).join('')}</div>
  </section>`;
}

export function renderCountry(slug) {
  const country = countryBySlug(slug);
  if (!country) {
    return `<section class="panel"><h1>Country not found</h1><p>We cover ${COUNTRIES.length} countries. <a href="#/">Back to all countries</a>.</p></section>`;
  }
  const popSeries = seriesOf(country, 'population').map((value, i) => ({ year: YEARS[i], value }));
  const gdpSeries = seriesOf(country, 'gdpPerCapita').map((value, i) => ({ year: YEARS[i], value }));
  const sameRegion = COUNTRIES.filter((c) => c.region === country.region && c.slug !== country.slug);
  const others = COUNTRIES.filter((c) => c.slug !== country.slug).slice(0, 2);
  const compareWith = sameRegion[0] ?? others[0];
  const compareWith2 = sameRegion[1] ?? others[1];

  const statCard = (indicatorId) => {
    const indicator = indicatorById(indicatorId);
    const value = valueOf(country, indicatorId);
    return `<div class="stat-card"><span class="stat-label">${indicator.label}</span><span class="stat-value">${shortValue(indicatorId, value)}</span><span class="stat-unit">${indicator.unit} · ${indicator.year}</span></div>`;
  };

  return `
  <section class="country-head">
    <p class="crumbs"><a href="#/">All countries</a> / ${country.region}</p>
    <div class="country-title"><span class="code-badge big">${country.code}</span><div><h1>${country.name}</h1><p>Capital: ${country.capital} · ${country.region}</p></div></div>
  </section>

  <section class="stat-grid">
    ${statCard('population')}${statCard('gdp')}${statCard('gdpPerCapita')}${statCard('lifeExpectancy')}${statCard('unemployment')}${statCard('inflation')}
  </section>

  <section class="panel">
    <h2>Population, 2020–2024</h2>
    ${lineChart({ points: popSeries, format: 'int', label: `Population of ${country.name}, 2020 to 2024` })}
    ${sourceNote(indicatorById('population'))}
  </section>

  <section class="panel">
    <h2>GDP per capita, 2020–2024</h2>
    ${lineChart({ points: gdpSeries, format: 'int', label: `GDP per capita of ${country.name}, 2020 to 2024` })}
    ${sourceNote(indicatorById('gdpPerCapita'))}
  </section>

  <section class="panel">
    <h2>All indicators</h2>
    <table class="data-table">
      <thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
      <tbody>${INDICATORS.map((indicator) => `<tr><td>${indicator.label}</td><td class="num">${formatValue(indicator.id, valueOf(country, indicator.id))}</td><td>${indicator.year}</td><td>${indicator.source}</td></tr>`).join('')}</tbody>
    </table>
    <p class="fineprint">Figures are rounded estimates from the sources shown. Population density is derived from population and land area.</p>
  </section>

  <section class="panel compare-cta">
    <h2>Compare ${country.name}</h2>
    <p>See ${country.name} side by side with ${compareWith.name} and ${compareWith2.name} across every indicator.</p>
    <a class="button" href="#/compare/${country.slug}/${compareWith.slug}/${compareWith2.slug}">Compare these three →</a>
  </section>`;
}

function compareSelect(id, selectedSlug, label) {
  return `<label class="compare-select"><span>${label}</span><select id="${id}" data-compare-select>${COUNTRIES.map((c) => `<option value="${c.slug}"${c.slug === selectedSlug ? ' selected' : ''}>${c.name}</option>`).join('')}</select></label>`;
}

export function renderCompare(aSlug, bSlug, cSlug) {
  const a = countryBySlug(aSlug) ?? COUNTRIES[0];
  const b = countryBySlug(bSlug) ?? COUNTRIES[1];
  const c = countryBySlug(cSlug) ?? COUNTRIES[2];
  const picked = [a, b, c];
  const chartIndicator = indicatorById('gdpPerCapita');

  const bestFor = (indicator) => {
    const values = picked.map((country) => valueOf(country, indicator.id));
    if (indicator.higherBetter === true) return Math.max(...values);
    if (indicator.higherBetter === false) return Math.min(...values);
    return null;
  };

  return `
  <section>
    <h1>Compare countries</h1>
    <p class="lede">Pick up to three countries and see every indicator side by side. The best value in each row is highlighted.</p>
    <div class="compare-pickers">
      ${compareSelect('compare-a', a.slug, 'Country A')}
      ${compareSelect('compare-b', b.slug, 'Country B')}
      ${compareSelect('compare-c', c.slug, 'Country C')}
    </div>
  </section>

  <section class="panel">
    <h2>${chartIndicator.label} — ${chartIndicator.year}</h2>
    ${barChart({ rows: picked.map((country) => ({ label: country.name, value: valueOf(country, 'gdpPerCapita') })), format: 'int', label: 'GDP per capita of the three compared countries' })}
    ${sourceNote(chartIndicator)}
  </section>

  <section class="panel">
    <h2>Side by side</h2>
    <table class="data-table compare-table">
      <thead><tr><th>Indicator</th>${picked.map((country) => `<th><a href="#/country/${country.slug}">${country.name}</a></th>`).join('')}</tr></thead>
      <tbody>${INDICATORS.map((indicator) => {
        const best = bestFor(indicator);
        return `<tr><td>${indicator.label}<span class="unit">${indicator.unit}</span></td>${picked.map((country) => {
          const value = valueOf(country, indicator.id);
          const isBest = best !== null && value === best;
          return `<td class="num${isBest ? ' best' : ''}">${formatValue(indicator.id, value)}</td>`;
        }).join('')}</tr>`;
      }).join('')}</tbody>
    </table>
    <p class="fineprint">Highlighted values are the best of the three: highest for life expectancy, lowest for unemployment and inflation. Sources and years are listed on each country page.</p>
  </section>`;
}

export function renderIndicators(selectedId = 'population') {
  const indicator = indicatorById(selectedId) ?? indicatorById('population');
  const rows = rankedBy(indicator.id, indicator.higherBetter !== false);

  return `
  <section>
    <h1>Browse indicators</h1>
    <p class="lede">One indicator, all twelve countries, ranked. Pick an indicator to see its definition, its source, and who leads.</p>
    <div class="indicator-picker" role="group" aria-label="Choose an indicator">
      ${INDICATORS.map((entry) => `<button type="button" data-indicator="${entry.id}" class="${entry.id === indicator.id ? 'active' : ''}">${entry.label}</button>`).join('')}
    </div>
  </section>

  <section class="panel">
    <h2>${indicator.label}</h2>
    <p>${indicator.blurb}</p>
    ${barChart({ rows: rows.map((row) => ({ label: row.country.name, value: row.value })), format: indicator.id === 'lifeExpectancy' || indicator.id === 'unemployment' || indicator.id === 'inflation' ? 'one-decimal' : 'int', label: `Countries ranked by ${indicator.label}` })}
    ${sourceNote(indicator)}
  </section>

  <section class="panel">
    <h2>Ranked table</h2>
    <table class="data-table">
      <thead><tr><th>Rank</th><th>Country</th><th>Value</th><th>Year</th></tr></thead>
      <tbody>${rows.map((row, i) => `<tr><td>${i + 1}</td><td><a href="#/country/${row.country.slug}">${row.country.name}</a></td><td class="num">${formatValue(indicator.id, row.value)}</td><td>${indicator.year}</td></tr>`).join('')}</tbody>
    </table>
  </section>`;
}

export function renderAbout() {
  return `
  <section class="panel about">
    <h1>About StatAtlas</h1>
    <p class="lede">StatAtlas is a small, fast reference for national statistics: population, GDP, life expectancy, jobs and prices for twelve countries, each figure labelled with its source and year.</p>
    <h2>Where the figures come from</h2>
    <ul>
      <li><strong>Population</strong> — UN World Population Prospects 2024, mid-year estimates.</li>
      <li><strong>GDP and GDP per capita</strong> — IMF World Economic Outlook, October 2024, current prices.</li>
      <li><strong>Life expectancy and land area</strong> — World Bank, World Development Indicators.</li>
      <li><strong>Unemployment</strong> — ILO modelled estimates, 2024.</li>
      <li><strong>Inflation</strong> — IMF World Economic Outlook, October 2024.</li>
    </ul>
    <h2>Method</h2>
    <p>Figures are rounded estimates from the public sources above, shown at the precision the source supports. Population density is derived from population and land area. The five-year series on each country page use the same sources for each year. If a source revises a figure, the next update of this site revises it too.</p>
    <h2>Why it works offline</h2>
    <p>The whole site is plain HTML, CSS and JavaScript with its data built in. It loads no fonts, scripts or images from the network, so it opens anywhere — on a slow connection, on a phone, or saved to disk — and it keeps no account and tracks nothing.</p>
    <p><a class="button" href="#/">Browse the countries →</a></p>
  </section>`;
}
