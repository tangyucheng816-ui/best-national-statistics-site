// StatAtlas router — hash routes, no framework.
// Routes:
//   #/                                  home
//   #/country/<slug>                    country profile
//   #/compare/<a>/<b>/<c>               three-country comparison
//   #/indicators                        indicator browser
//   #/about                             sources and method
//
// Controls are bound by event delegation so re-renders never lose them.

import { renderAbout, renderCompare, renderCountry, renderHome, renderIndicators } from './views.js';

const app = document.getElementById('app');

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const parts = hash.split('/').filter(Boolean);
  const [page, ...rest] = parts;

  let html;
  let active = 'home';
  if (page === 'country' && rest[0]) {
    html = renderCountry(rest[0]);
    active = 'countries';
  } else if (page === 'compare') {
    html = renderCompare(rest[0], rest[1], rest[2]);
    active = 'compare';
  } else if (page === 'indicators') {
    html = renderIndicators(window.__statAtlasIndicator ?? 'population');
    active = 'indicators';
  } else if (page === 'about') {
    html = renderAbout();
    active = 'about';
  } else {
    html = renderHome();
    active = 'home';
  }

  app.innerHTML = html;
  document.querySelectorAll('nav a').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === active);
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);

// Live search on the home page: filters country cards by name, region or
// capital, and reports when nothing matches.
document.addEventListener('input', (event) => {
  if (event.target.id !== 'search') return;
  const query = event.target.value.trim().toLowerCase();
  const grid = document.getElementById('country-grid');
  if (!grid) return;
  let visible = 0;
  grid.querySelectorAll('.country-card').forEach((card) => {
    const match = !query || card.dataset.search.includes(query);
    card.style.display = match ? '' : 'none';
    if (match) visible += 1;
  });
  const empty = document.getElementById('no-results');
  if (empty) empty.hidden = visible !== 0;
});

// Compare page: changing a country picker rewrites the hash, which
// re-renders the comparison through the router.
document.addEventListener('change', (event) => {
  if (!event.target.matches('[data-compare-select]')) return;
  const a = document.getElementById('compare-a')?.value ?? 'united-states';
  const b = document.getElementById('compare-b')?.value ?? 'china';
  const c = document.getElementById('compare-c')?.value ?? 'india';
  location.hash = `#/compare/${a}/${b}/${c}`;
});

// Indicators page: picking an indicator re-renders that view in place.
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-indicator]');
  if (!button) return;
  window.__statAtlasIndicator = button.dataset.indicator;
  app.innerHTML = renderIndicators(button.dataset.indicator);
});

route();
