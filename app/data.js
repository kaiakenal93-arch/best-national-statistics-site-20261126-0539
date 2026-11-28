// Statistik Indonesia — data tables.
// Every figure is a published statistic, typed here from the verified tables
// in SCOPE.md. World Bank Open Data API, accessed 28 Nov 2026 (dataset last
// updated 2026-11-11); provincial figures from BPS, mid-2024. No figure is
// invented: each entry carries its value, year and source exactly as published.

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Headline indicators. `display` is the exact published rendering;
// `unit` is the unit shown under the value; `note` is shown in small print.
export const INDICATORS = [
  { id: 'pop', name: 'Population', display: '283,487,931', unit: 'people', year: 2024, source: 'World Bank', code: 'SP.POP.TOTL' },
  { id: 'popgrowth', name: 'Population growth', display: '0.81%', unit: 'per year', year: 2024, source: 'World Bank', code: 'SP.POP.GROW' },
  { id: 'gdp', name: 'GDP (current US$)', display: '$1,396.3 bn', unit: 'billion US$', year: 2024, source: 'World Bank', code: 'NY.GDP.MKTP.CD' },
  { id: 'gdppc', name: 'GDP per capita', display: '$4,925', unit: 'current US$', year: 2024, source: 'World Bank', code: 'NY.GDP.PCAP.CD' },
  { id: 'growth', name: 'GDP growth', display: '5.03%', unit: 'annual %', year: 2024, source: 'World Bank', code: 'NY.GDP.MKTP.KD.ZG' },
  { id: 'inflation', name: 'Inflation (CPI)', display: '2.18%', unit: 'annual %', year: 2024, source: 'World Bank', code: 'FP.CPI.TOTL.ZG' },
  { id: 'unemp', name: 'Unemployment', display: '3.30%', unit: 'of labour force', year: 2024, source: 'World Bank', code: 'SL.UEM.TOTL.ZS', note: 'ILO modelled estimate' },
  { id: 'poverty', name: 'Poverty (national line)', display: '9.0%', unit: 'of population', year: 2024, source: 'World Bank', code: 'SI.POV.NAHC' },
  { id: 'lifeexp', name: 'Life expectancy', display: '71.3', unit: 'years', year: 2024, source: 'World Bank', code: 'SP.DYN.LE00.IN' },
  { id: 'infmort', name: 'Infant mortality', display: '15.2', unit: 'per 1,000 live births', year: 2024, source: 'World Bank', code: 'SP.DYN.IMRT.IN' },
  { id: 'internet', name: 'Internet users', display: '72.8%', unit: 'of population', year: 2024, source: 'World Bank', code: 'IT.NET.USER.ZS' },
  { id: 'urban', name: 'Urban population', display: '58.8%', unit: 'of population', year: 2024, source: 'World Bank', code: 'SP.URB.TOTL.IN.ZS' },
  { id: 'age014', name: 'Age 0–14', display: '24.6%', unit: 'of population', year: 2024, source: 'World Bank', code: 'SP.POP.0014.TO.ZS' },
  { id: 'age65', name: 'Age 65+', display: '7.3%', unit: 'of population', year: 2024, source: 'World Bank', code: 'SP.POP.65UP.TO.ZS' },
  { id: 'exports', name: 'Exports of goods & services', display: '22.3%', unit: 'of GDP', year: 2024, source: 'World Bank', code: 'NE.EXP.GNFS.ZS' },
  { id: 'imports', name: 'Imports of goods & services', display: '20.5%', unit: 'of GDP', year: 2024, source: 'World Bank', code: 'NE.IMP.GNFS.ZS' },
  { id: 'literacy', name: 'Adult literacy', display: '96.0%', unit: 'of adults 15+', year: 2020, source: 'World Bank', code: 'SE.ADT.LITR.ZS', note: 'Latest value published by the World Bank' },
];

// Time series, 2015–2024, World Bank.
export const SERIES = {
  growth: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.70, 5.31, 5.05, 5.03],
  population: [261.8, 264.6, 267.3, 270.0, 272.5, 274.8, 276.8, 278.8, 281.2, 283.5],
  gdp: [860.9, 931.9, 1015.6, 1042.3, 1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1396.3],
  inflation: [6.36, 3.53, 3.81, 3.20, 3.03, 1.92, 1.56, 4.21, 3.67, 2.18],
};

export const SERIES_META = {
  growth: { label: 'GDP growth', unit: '% per year', source: 'World Bank', year: '2015–2024', format: (v) => v.toFixed(2) + '%' },
  population: { label: 'Population', unit: 'million people', source: 'World Bank', year: '2015–2024', format: (v) => v.toFixed(1) + 'M' },
  gdp: { label: 'GDP', unit: 'billion US$', source: 'World Bank', year: '2015–2024', format: (v) => '$' + v.toFixed(1) + ' bn' },
  inflation: { label: 'Inflation (CPI)', unit: '% per year', source: 'World Bank', year: '2015–2024', format: (v) => v.toFixed(2) + '%' },
};

// Top 10 provinces by population, BPS mid-2024 (millions of people).
export const PROVINCES = [
  { name: 'Jawa Barat', pop: 50.35 },
  { name: 'Jawa Timur', pop: 41.81 },
  { name: 'Jawa Tengah', pop: 37.89 },
  { name: 'Sumatera Utara', pop: 15.59 },
  { name: 'Banten', pop: 12.43 },
  { name: 'DKI Jakarta', pop: 10.70 },
  { name: 'Sulawesi Selatan', pop: 9.50 },
  { name: 'Lampung', pop: 9.40 },
  { name: 'Sumatera Selatan', pop: 8.80 },
  { name: 'Riau', pop: 6.70 },
];

export const PROVINCE_META = {
  source: 'BPS, mid-2024',
  nationalTotal: '281.6M',
  nationalTotalNote: 'BPS mid-2024 national total; the World Bank 2024 end-year estimate is 283.5M — different reference dates.',
};

// Age structure, World Bank 2024. The 15–64 share is the arithmetic remainder
// (100 − 24.6 − 7.3 = 68.1), labelled as derived on the page.
export const AGE_STRUCTURE = [
  { label: 'Age 0–14', value: 24.6, color: '#e8a33d' },
  { label: 'Age 15–64', value: 68.1, color: '#0f4c4c', derived: true },
  { label: 'Age 65+', value: 7.3, color: '#7fb069' },
];

// Java's share of the national population, Dukcapil Semester I 2024.
export const JAVA_SHARE = { value: '55.93%', source: 'Dukcapil, Semester I 2024' };

export const SOURCES = [
  { name: 'World Bank Open Data', detail: 'api.worldbank.org — all headline indicators and time series, accessed 28 Nov 2026; dataset last updated 2026-11-11. Figures are for 2024 unless a different year is shown next to the value.' },
  { name: 'BPS — Statistics Indonesia', detail: 'Provincial populations, mid-2024 estimates. National total 281.6M (mid-2024); the World Bank 2024 end-year estimate is 283.5M — the two totals use different reference dates.' },
  { name: 'Dukcapil — Ministry of Home Affairs', detail: 'Java holds 55.93% of the national population, Semester I 2024.' },
];

