// StatAtlas data — 12 countries, 8 indicators.
//
// Every figure is a rounded estimate from the public source named on its
// indicator, for the year shown. Population and GDP per capita also carry a
// five-year series (2020-2024) so the country pages can chart change over
// time. Figures are rounded to the precision shown; see the About page for
// the method note.

export const YEARS = [2020, 2021, 2022, 2023, 2024];

export const INDICATORS = [
  {
    id: 'population',
    label: 'Population',
    unit: 'million people',
    source: 'UN World Population Prospects 2024',
    year: 2024,
    blurb: 'Mid-year population estimate.',
    higherBetter: null,
  },
  {
    id: 'gdp',
    label: 'GDP (nominal)',
    unit: 'US$ billion',
    source: 'IMF World Economic Outlook, October 2024',
    year: 2024,
    blurb: 'Gross domestic product at current prices.',
    higherBetter: null,
  },
  {
    id: 'gdpPerCapita',
    label: 'GDP per capita',
    unit: 'US$',
    source: 'IMF World Economic Outlook, October 2024',
    year: 2024,
    blurb: 'GDP divided by mid-year population.',
    higherBetter: null,
  },
  {
    id: 'lifeExpectancy',
    label: 'Life expectancy at birth',
    unit: 'years',
    source: 'World Bank, World Development Indicators',
    year: 2023,
    blurb: 'Years a newborn would live if current death rates held.',
    higherBetter: true,
  },
  {
    id: 'unemployment',
    label: 'Unemployment rate',
    unit: '% of labour force',
    source: 'ILO modelled estimates, 2024',
    year: 2024,
    blurb: 'Share of the labour force without work but available for it.',
    higherBetter: false,
  },
  {
    id: 'inflation',
    label: 'Consumer price inflation',
    unit: '% per year',
    source: 'IMF World Economic Outlook, October 2024',
    year: 2024,
    blurb: 'Annual change in consumer prices.',
    higherBetter: false,
  },
  {
    id: 'area',
    label: 'Land area',
    unit: 'km²',
    source: 'World Bank, World Development Indicators',
    year: 2024,
    blurb: 'Total land area, excluding inland water.',
    higherBetter: null,
  },
  {
    id: 'density',
    label: 'Population density',
    unit: 'people per km²',
    source: 'Derived from population and land area',
    year: 2024,
    blurb: 'Population divided by land area.',
    higherBetter: null,
  },
];

export const COUNTRIES = [
  {
    slug: 'united-states',
    name: 'United States',
    code: 'US',
    region: 'North America',
    capital: 'Washington, D.C.',
    values: {
      population: { value: 340, series: [331, 332, 334, 336, 340] },
      gdp: { value: 29200 },
      gdpPerCapita: { value: 85800, series: [63700, 70200, 76300, 81700, 85800] },
      lifeExpectancy: { value: 78.4 },
      unemployment: { value: 4.0 },
      inflation: { value: 2.9 },
      area: { value: 9833517 },
    },
  },
  {
    slug: 'china',
    name: 'China',
    code: 'CN',
    region: 'East Asia',
    capital: 'Beijing',
    values: {
      population: { value: 1410, series: [1411, 1412, 1412, 1411, 1410] },
      gdp: { value: 18700 },
      gdpPerCapita: { value: 13300, series: [10400, 12600, 12700, 12700, 13300] },
      lifeExpectancy: { value: 78.6 },
      unemployment: { value: 5.1 },
      inflation: { value: 0.2 },
      area: { value: 9596961 },
    },
  },
  {
    slug: 'india',
    name: 'India',
    code: 'IN',
    region: 'South Asia',
    capital: 'New Delhi',
    values: {
      population: { value: 1450, series: [1396, 1407, 1417, 1429, 1450] },
      gdp: { value: 3900 },
      gdpPerCapita: { value: 2700, series: [1900, 2200, 2400, 2600, 2700] },
      lifeExpectancy: { value: 67.7 },
      unemployment: { value: 4.9 },
      inflation: { value: 4.7 },
      area: { value: 3287263 },
    },
  },
  {
    slug: 'japan',
    name: 'Japan',
    code: 'JP',
    region: 'East Asia',
    capital: 'Tokyo',
    values: {
      population: { value: 124, series: [126, 125, 125, 124, 124] },
      gdp: { value: 4100 },
      gdpPerCapita: { value: 32500, series: [39500, 39900, 34000, 33800, 32500] },
      lifeExpectancy: { value: 84.0 },
      unemployment: { value: 2.6 },
      inflation: { value: 2.7 },
      area: { value: 377975 },
    },
  },
  {
    slug: 'germany',
    name: 'Germany',
    code: 'DE',
    region: 'Western Europe',
    capital: 'Berlin',
    values: {
      population: { value: 84, series: [83, 83, 84, 84, 84] },
      gdp: { value: 4700 },
      gdpPerCapita: { value: 55700, series: [46200, 51300, 48700, 52700, 55700] },
      lifeExpectancy: { value: 81.7 },
      unemployment: { value: 3.4 },
      inflation: { value: 2.2 },
      area: { value: 357588 },
    },
  },
  {
    slug: 'united-kingdom',
    name: 'United Kingdom',
    code: 'GB',
    region: 'Northern Europe',
    capital: 'London',
    values: {
      population: { value: 69, series: [67, 67, 68, 68, 69] },
      gdp: { value: 3600 },
      gdpPerCapita: { value: 52400, series: [41300, 46400, 46000, 48900, 52400] },
      lifeExpectancy: { value: 81.7 },
      unemployment: { value: 4.3 },
      inflation: { value: 2.5 },
      area: { value: 242495 },
    },
  },
  {
    slug: 'france',
    name: 'France',
    code: 'FR',
    region: 'Western Europe',
    capital: 'Paris',
    values: {
      population: { value: 68, series: [68, 68, 68, 68, 68] },
      gdp: { value: 3100 },
      gdpPerCapita: { value: 46000, series: [39000, 43600, 41000, 44500, 46000] },
      lifeExpectancy: { value: 83.3 },
      unemployment: { value: 7.4 },
      inflation: { value: 2.0 },
      area: { value: 551695 },
    },
  },
  {
    slug: 'brazil',
    name: 'Brazil',
    code: 'BR',
    region: 'South America',
    capital: 'Brasília',
    values: {
      population: { value: 216, series: [213, 214, 215, 216, 216] },
      gdp: { value: 2200 },
      gdpPerCapita: { value: 10000, series: [6800, 7500, 9000, 10000, 10000] },
      lifeExpectancy: { value: 76.4 },
      unemployment: { value: 6.6 },
      inflation: { value: 4.4 },
      area: { value: 8514877 },
    },
  },
  {
    slug: 'mexico',
    name: 'Mexico',
    code: 'MX',
    region: 'North America',
    capital: 'Mexico City',
    values: {
      population: { value: 130, series: [128, 129, 130, 130, 130] },
      gdp: { value: 1800 },
      gdpPerCapita: { value: 13900, series: [9500, 10300, 11500, 13300, 13900] },
      lifeExpectancy: { value: 75.5 },
      unemployment: { value: 2.8 },
      inflation: { value: 4.7 },
      area: { value: 1964375 },
    },
  },
  {
    slug: 'indonesia',
    name: 'Indonesia',
    code: 'ID',
    region: 'Southeast Asia',
    capital: 'Jakarta',
    values: {
      population: { value: 283, series: [274, 276, 278, 281, 283] },
      gdp: { value: 1400 },
      gdpPerCapita: { value: 4900, series: [3900, 4300, 4700, 4800, 4900] },
      lifeExpectancy: { value: 68.8 },
      unemployment: { value: 4.9 },
      inflation: { value: 2.3 },
      area: { value: 1904569 },
    },
  },
  {
    slug: 'nigeria',
    name: 'Nigeria',
    code: 'NG',
    region: 'West Africa',
    capital: 'Abuja',
    values: {
      population: { value: 233, series: [206, 213, 219, 226, 233] },
      gdp: { value: 250 },
      gdpPerCapita: { value: 1100, series: [2100, 2100, 2200, 1600, 1100] },
      lifeExpectancy: { value: 52.7 },
      unemployment: { value: 5.4 },
      inflation: { value: 33.2 },
      area: { value: 923768 },
    },
  },
  {
    slug: 'bangladesh',
    name: 'Bangladesh',
    code: 'BD',
    region: 'South Asia',
    capital: 'Dhaka',
    values: {
      population: { value: 173, series: [165, 167, 169, 171, 173] },
      gdp: { value: 450 },
      gdpPerCapita: { value: 2700, series: [2100, 2400, 2500, 2700, 2700] },
      lifeExpectancy: { value: 74.5 },
      unemployment: { value: 4.5 },
      inflation: { value: 10.3 },
      area: { value: 147570 },
    },
  },
];

// ---- derived values and lookups (computed, never stored) ----

export function densityOf(country) {
  const popMillions = country.values.population.value;
  const areaKm2 = country.values.area.value;
  return Math.round((popMillions * 1e6) / areaKm2);
}

export function valueOf(country, indicatorId) {
  if (indicatorId === 'density') return densityOf(country);
  return country.values[indicatorId].value;
}

export function seriesOf(country, indicatorId) {
  return country.values[indicatorId]?.series ?? null;
}

export function indicatorById(id) {
  return INDICATORS.find((entry) => entry.id === id);
}

export function countryBySlug(slug) {
  return COUNTRIES.find((entry) => entry.slug === slug);
}

export function rankedBy(indicatorId, descending = true) {
  const rows = COUNTRIES.map((country) => ({
    country,
    value: valueOf(country, indicatorId),
  }));
  rows.sort((a, b) => (descending ? b.value - a.value : a.value - b.value));
  return rows;
}

export function totalPopulationMillions() {
  return COUNTRIES.reduce((sum, country) => sum + country.values.population.value, 0);
}
