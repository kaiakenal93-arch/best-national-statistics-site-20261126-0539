// Statistik Indonesia — views + router.
// One render function per section. Every figure is rendered with its value,
// year and source next to it; nothing is a placeholder.

import { INDICATORS, SERIES, SERIES_META, YEARS, PROVINCES, PROVINCE_META, AGE_STRUCTURE, JAVA_SHARE, SOURCES } from './data.js';
import { lineChart, hbarChart, donut, donutLegend, meterBar } from './charts.js';

function ind(id) {
  return INDICATORS.find((x) => x.id === id);
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// One indicator card: name, big value, unit, year + source, optional note.
function card(item) {
  return `<article class="card" data-name="${esc(item.name.toLowerCase())}">
    <h3>${esc(item.name)}</h3>
    <p class="value">${esc(item.display)}</p>
    <p class="unit">${esc(item.unit)}</p>
    <p class="src">${esc(item.source)} · ${item.year}${item.note ? ` · ${esc(item.note)}` : ''}</p>
  </article>`;
}

function sectionHead(title, sub) {
  return `<header class="sec-head"><h2>${esc(title)}</h2><p>${esc(sub)}</p></header>`;
}

const ROUTES = [
  { hash: '#/', label: 'Overview', render: renderOverview },
  { hash: '#/ekonomi', label: 'Economy', render: renderEconomy },
  { hash: '#/penduduk', label: 'People', render: renderPeople },
  { hash: '#/kesehatan-pendidikan', label: 'Health & Education', render: renderHealth },
  { hash: '#/provinsi', label: 'Regions', render: renderRegions },
  { hash: '#/sumber', label: 'Sources', render: renderSources },
];

export function renderOverview() {
  const eight = ['pop', 'gdp', 'gdppc', 'growth', 'inflation', 'unemp', 'poverty', 'lifeexp'].map(ind);
  return `
  ${sectionHead('Indonesia at a glance', '17 headline indicators, four ten-year series and the ten largest provinces. Every figure carries its source and year.')}
  <div class="glance">
    <span><strong>283,487,931</strong> people · World Bank 2024</span>
    <span><strong>$1,396.3 bn</strong> GDP · World Bank 2024</span>
    <span><strong>5.03%</strong> growth · World Bank 2024</span>
    <span><strong>2.18%</strong> inflation · World Bank 2024</span>
  </div>
  <div class="search-row">
    <label for="q">Search indicators</label>
    <input id="q" type="search" placeholder="Try “inflation”, “literacy”, “trade”…" autocomplete="off">
    <span id="q-count" class="fine">8 of 8 shown</span>
  </div>
  <div class="cards" id="cards">${eight.map(card).join('')}</div>
  <div class="charts-2col">
    <figure class="panel">
      <figcaption>GDP growth, 2015–2024 <span class="fine">World Bank</span></figcaption>
      ${lineChart(YEARS, SERIES.growth, { color: '#0f4c4c', format: SERIES_META.growth.format, yTicks: 4 })}
      <p class="fine">Annual % change in real GDP. The −2.07% dip in 2020 is the COVID-19 contraction; growth returned to 5.31% in 2022.</p>
    </figure>
    <figure class="panel">
      <figcaption>Population, 2015–2024 <span class="fine">World Bank</span></figcaption>
      ${lineChart(YEARS, SERIES.population, { color: '#e8a33d', format: SERIES_META.population.format, yTicks: 4 })}
      <p class="fine">Millions of people. Indonesia grew from 261.8M in 2015 to 283.5M in 2024 — about 0.81% a year in 2024.</p>
    </figure>
  </div>`;
}

export function renderEconomy() {
  const six = ['gdp', 'gdppc', 'growth', 'inflation', 'exports', 'imports'].map(ind);
  return `
  ${sectionHead('Economy', 'Output, prices and trade — all figures World Bank, 2024.')}
  <div class="cards">${six.map(card).join('')}</div>
  <div class="panel">
    <div class="toggle-row" role="group" aria-label="Choose series">
      <span class="toggle-label">Series:</span>
      <button class="toggle active" data-series="growth">GDP growth</button>
      <button class="toggle" data-series="inflation">Inflation</button>
      <button class="toggle" data-series="gdp">GDP ($ bn)</button>
    </div>
    <div id="econ-chart">${lineChart(YEARS, SERIES.growth, { color: '#0f4c4c', format: SERIES_META.growth.format, yTicks: 4 })}</div>
    <p class="fine" id="econ-note">GDP growth, % per year · World Bank, 2015–2024. Growth has held near 5% every year since 2022.</p>
  </div>
  <div class="explain">
    <p><strong>GDP $1,396.3 bn</strong> — current US dollars, World Bank 2024. Nominal output rose from $860.9 bn in 2015.</p>
    <p><strong>GDP per capita $4,925</strong> — current US dollars, World Bank 2024.</p>
    <p><strong>Inflation 2.18%</strong> — consumer prices, annual, World Bank 2024; down from 6.36% in 2015.</p>
    <p><strong>Trade</strong> — exports 22.3% of GDP and imports 20.5% of GDP, World Bank 2024; Indonesia ran a goods-and-services surplus.</p>
  </div>`;
}

export function renderPeople() {
  const five = ['pop', 'popgrowth', 'urban', 'age014', 'age65'].map(ind);
  return `
  ${sectionHead('People', 'Who lives in Indonesia, where, and how the age structure looks — World Bank, 2024.')}
  <div class="cards">${five.map(card).join('')}</div>
  <div class="charts-2col">
    <figure class="panel">
      <figcaption>Age structure, 2024 <span class="fine">World Bank</span></figcaption>
      <div class="donut-wrap">${donut(AGE_STRUCTURE, { size: 220 })}${donutLegend(AGE_STRUCTURE)}</div>
      <p class="fine">The 15–64 share (68.1%) is the arithmetic remainder of the two published shares (100 − 24.6 − 7.3).</p>
    </figure>
    <figure class="panel">
      <figcaption>Population, 2015–2024 <span class="fine">World Bank</span></figcaption>
      ${lineChart(YEARS, SERIES.population, { color: '#0f4c4c', format: SERIES_META.population.format, yTicks: 4 })}
      <p class="fine">Millions of people. Urban residents were 58.8% of the population in 2024.</p>
    </figure>
  </div>
  <div class="cards">${['literacy', 'internet'].map(ind).join('')}</div>
  <p class="fine">Adult literacy 96.0% is the latest value the World Bank publishes (2020). Internet users 72.8% of the population, 2024.</p>`;
}

export function renderHealth() {
  const four = ['lifeexp', 'infmort', 'literacy', 'internet'].map(ind);
  return `
  ${sectionHead('Health & Education', 'How long Indonesians live, how many infants survive, and how many read and connect — World Bank.')}
  <div class="cards">${four.map(card).join('')}</div>
  <div class="meters">
    <div class="meter-row"><span>Life expectancy <strong>71.3 years</strong> · 2024</span>${meterBar(71.3, 100, '#0f4c4c')}</div>
    <div class="meter-row"><span>Infant mortality <strong>15.2</strong> per 1,000 live births · 2024 — lower is better</span>${meterBar(15.2, 100, '#e8a33d')}</div>
    <div class="meter-row"><span>Adult literacy <strong>96.0%</strong> · 2020 (latest published)</span>${meterBar(96.0, 100, '#7fb069')}</div>
    <div class="meter-row"><span>Internet users <strong>72.8%</strong> of population · 2024</span>${meterBar(72.8, 100, '#0f4c4c')}</div>
  </div>
  <div class="explain">
    <p><strong>Life expectancy 71.3 years</strong> — at birth, World Bank 2024.</p>
    <p><strong>Infant mortality 15.2 per 1,000 live births</strong> — World Bank 2024.</p>
    <p><strong>Adult literacy 96.0%</strong> — adults aged 15 and above, World Bank 2020, the latest value published.</p>
    <p><strong>Internet users 72.8%</strong> — share of the population, World Bank 2024.</p>
  </div>`;
}

export function renderRegions() {
  const rows = PROVINCES.map((p) => ({ label: p.name, value: p.pop, valueText: p.pop.toFixed(2) + 'M' }));
  return `
  ${sectionHead('Regions', 'The ten largest provinces hold most of the country — BPS mid-2024 estimates, millions of people.')}
  <div class="panel">
    <figcaption class="panel-title">Top 10 provinces by population <span class="fine">BPS, mid-2024</span></figcaption>
    ${hbarChart(rows, {})}
    <p class="fine">National total: ${PROVINCE_META.nationalTotal} (BPS, mid-2024). The World Bank 2024 end-year estimate is 283.5M — different reference dates.</p>
  </div>
  <div class="panel">
    <table id="prov-table">
      <thead><tr>
        <th><button class="sort" data-sort="name">Province ↕</button></th>
        <th><button class="sort" data-sort="pop">Population (millions) ↕</button></th>
        <th>Source</th>
      </tr></thead>
      <tbody id="prov-body"></tbody>
    </table>
    <p class="fine">Java holds ${JAVA_SHARE.value} of the national population (${JAVA_SHARE.source}). Click a column header to sort.</p>
  </div>`;
}

export function renderSources() {
  return `
  ${sectionHead('Sources & methods', 'Where every number on this site comes from, and what each one means.')}
  <div class="sources">
    ${SOURCES.map((s) => `<article class="source"><h3>${esc(s.name)}</h3><p>${esc(s.detail)}</p></article>`).join('')}
  </div>
  <div class="explain">
    <p><strong>Unemployment — read the label.</strong> The 3.30% figure is the World Bank’s ILO modelled estimate for 2024. BPS’s own open-unemployment rate (August 2024) is 4.91% — a different measure, so the two are never mixed on this site.</p>
    <p><strong>No debt figure.</strong> The World Bank pull used for this site has no central-government-debt value for Indonesia, so no debt number is shown anywhere.</p>
    <p><strong>Years are honest.</strong> Literacy is shown as 2020 because that is the latest value the World Bank publishes; every other headline figure is 2024. Series run 2015–2024.</p>
    <p><strong>Derived, not published.</strong> Only one number on this site is computed rather than published: the 15–64 age share (68.1%) is the remainder of the two published age shares, and it is labelled as derived wherever it appears.</p>
  </div>`;
}

// ---- router ----

function provinceRows(order, dir) {
  const rows = [...PROVINCES];
  rows.sort((a, b) => {
    if (order === 'name') return dir * a.name.localeCompare(b.name);
    return dir * (a.pop - b.pop);
  });
  return rows.map((p) => `<tr><td>${esc(p.name)}</td><td>${p.pop.toFixed(2)}</td><td class="fine">${esc(PROVINCE_META.source)}</td></tr>`).join('');
}

function wire(section) {
  if (section === '#/') {
    const q = document.getElementById('q');
    const count = document.getElementById('q-count');
    q.addEventListener('input', () => {
      const needle = q.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('#cards .card').forEach((el) => {
        const hit = !needle || el.dataset.name.includes(needle);
        el.style.display = hit ? '' : 'none';
        if (hit) shown += 1;
      });
      count.textContent = `${shown} of 8 shown`;
    });
  }
  if (section === '#/ekonomi') {
    let current = 'growth';
    document.querySelectorAll('.toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        current = btn.dataset.series;
        document.querySelectorAll('.toggle').forEach((b) => b.classList.toggle('active', b === btn));
        const meta = SERIES_META[current];
        document.getElementById('econ-chart').innerHTML = lineChart(YEARS, SERIES[current], { color: '#0f4c4c', format: meta.format, yTicks: 4 });
        document.getElementById('econ-note').textContent = `${meta.label}, ${meta.unit} · World Bank, 2015–2024.`;
      });
    });
  }
  if (section === '#/provinsi') {
    let order = 'pop', dir = -1;
    const body = document.getElementById('prov-body');
    body.innerHTML = provinceRows(order, dir);
    document.querySelectorAll('.sort').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        if (order === key) dir = -dir; else { order = key; dir = key === 'name' ? 1 : -1; }
        body.innerHTML = provinceRows(order, dir);
      });
    });
  }
}

export function show() {
  const hash = location.hash || '#/';
  const route = ROUTES.find((r) => r.hash === hash) || ROUTES[0];
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === route.hash);
    if (a.getAttribute('href') === route.hash) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  const view = document.getElementById('view');
  view.innerHTML = route.render();
  wire(route.hash);
  window.__shotReady = true;
}
