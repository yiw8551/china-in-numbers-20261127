/* China in Numbers — application: hash router, the six section views, and
   the interactive pieces (indicator search, GDP chart toggle, sortable
   provincial table, province-versus-province comparison). */

import {
  HEADLINE, YEARS_2015_2024, GDP_LEVEL, GDP_GROWTH, GDP_SECTORS, POPULATION,
  VITAL_YEARS, BIRTHS, DEATHS, URBANISATION, AGEING_YEARS, AGE_60_PLUS,
  AGE_65_PLUS, AGE_STRUCTURE_2024, POPULATION_FACTS, ECONOMY_FACTS,
} from "./data-core.js";
import { PROVINCES, shareOfNational, gdpPerHead } from "./data-regions.js";
import {
  INCOME_YEARS, INCOME_ALL, INCOME_URBAN, INCOME_RURAL, CPI_YEARS, CPI,
  JOBS_YEARS, UNEMPLOYMENT, SOCIETY_FACTS, SOURCES,
} from "./data-society.js";
import { lineChart, barChart, groupedBars, donut, hbarChart, legend } from "./charts.js";

const view = document.getElementById("view");
const searchInput = document.getElementById("indicator-search");
const TEAL = "#1e6f6a", RED = "#b3371f", GOLD = "#b98a1d", INK = "#1e2a30";

const num = (v) => v.toLocaleString("en-US");
const oneDp = (v) => v.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/* ---------- shared pieces ---------- */

function statCards() {
  return `<div class="stat-grid" id="stat-grid">${HEADLINE.map((h) => `
    <article class="stat-card" data-search="${(h.label + " " + h.change).toLowerCase()}">
      <div class="stat-label">${h.label}</div>
      <div class="stat-value">${h.value} <span class="stat-unit">${h.unit}</span></div>
      <div class="stat-change">${h.change}</div>
      <div class="stat-source">${h.source}</div>
    </article>`).join("")}
  </div>
  <p class="no-results" id="no-results" hidden>No indicator matches that search — try “GDP”, “income”, “births” or “trade”.</p>`;
}

function factGrid(facts) {
  return `<div class="fact-list">${facts.map((f) => `
    <div class="fact">
      <div class="fact-big">${f.big}</div>
      <div class="fact-what">${f.what}</div>
      <div class="fact-src">${f.src}</div>
    </div>`).join("")}</div>`;
}

function applySearch(term) {
  const grid = document.getElementById("stat-grid");
  if (!grid) return;
  const q = term.trim().toLowerCase();
  let visible = 0;
  grid.querySelectorAll(".stat-card").forEach((card) => {
    const hit = !q || card.dataset.search.includes(q);
    card.classList.toggle("hidden", !hit);
    if (hit) visible++;
  });
  document.getElementById("no-results").hidden = visible > 0;
}

/* ---------- views ---------- */

function renderOverview() {
  view.innerHTML = `
    <div class="page-head">
      <h1>China at a glance</h1>
      <p class="lede">The headline numbers of the world's second-largest economy and its 1.41 billion
      people — every figure from published official statistics, with its source and year attached.
      Search above, or open a section for the full picture.</p>
    </div>
    ${statCards()}
    <h2 class="section-title">Ten years of growth</h2>
    <p class="section-note">GDP at current prices has almost doubled in a decade, through the pandemic
    dip of 2020 and the rebound that followed.</p>
    <div class="panel">
      <h3>Gross domestic product, 2015–2024</h3>
      <p class="panel-sub">Trillion yuan, current prices</p>
      ${lineChart({ series: [{ label: "GDP", color: TEAL, values: GDP_LEVEL }], xLabels: YEARS_2015_2024, unit: "tn yuan", decimals: 0 })}
      <p class="chart-foot">Source: NBS Statistical Communiqués 2015–2024. See the Economy section for growth rates and the sector split.</p>
    </div>
    <div class="two-col">
      <div class="panel">
        <h3>A country moving to town</h3>
        <p class="panel-sub">Urban share of population, %</p>
        ${lineChart({ series: [{ label: "Urbanisation", color: RED, values: URBANISATION }], xLabels: YEARS_2015_2024, unit: "%", decimals: 1, height: 240 })}
        <p class="chart-foot">Source: NBS. The step in 2020 reflects the census count.</p>
      </div>
      <div class="panel">
        <h3>The population peak</h3>
        <p class="panel-sub">Total population, million, year-end</p>
        ${lineChart({ series: [{ label: "Population", color: GOLD, values: POPULATION }], xLabels: YEARS_2015_2024, unit: "m", decimals: 0, height: 240 })}
        <p class="chart-foot">Source: NBS. Population peaked at 1,412.4 million in 2021.</p>
      </div>
    </div>
    <div class="callout"><strong>Reading this atlas:</strong> figures marked 2024 are preliminary and
    come from the Statistical Communiqué published in February 2025. The
    <a href="#/sources">Sources &amp; methods</a> page lists every publication behind the numbers.</div>`;
  applySearch(searchInput.value || "");
}

function renderPopulation() {
  view.innerHTML = `
    <div class="page-head">
      <h1>Population</h1>
      <p class="lede">1,408.28 million people at the end of 2024. The population has fallen for three
      years in a row, births ticked up in the dragon year, and more than one person in five is now
      over 60.</p>
    </div>
    <h2 class="section-title">Births and deaths</h2>
    <p class="section-note">Deaths have exceeded births since 2022. Births in 2024 rose to 9.54 million —
    the first increase since 2016 — while deaths eased back from their 2023 high.</p>
    <div class="panel">
      <h3>Births and deaths, 2016–2024</h3>
      <p class="panel-sub">Million people a year</p>
      ${legend([{ label: "Births", color: TEAL }, { label: "Deaths", color: RED }])}
      ${groupedBars({ labels: VITAL_YEARS, a: { values: BIRTHS }, b: { values: DEATHS } })}
      <p class="chart-foot">Source: NBS Statistical Communiqués 2016–2024.</p>
    </div>
    <div class="two-col">
      <div class="panel">
        <h3>An ageing country</h3>
        <p class="panel-sub">Share of population aged 60+ and 65+, %</p>
        ${legend([{ label: "Aged 60+", color: RED }, { label: "Aged 65+", color: GOLD }])}
        ${lineChart({ series: [
          { label: "60+", color: RED, values: AGE_60_PLUS },
          { label: "65+", color: GOLD, values: AGE_65_PLUS },
        ], xLabels: AGEING_YEARS, unit: "%", decimals: 1, height: 250 })}
        <p class="chart-foot">Source: population censuses 2000, 2010, 2020; NBS 2024.</p>
      </div>
      <div class="panel">
        <h3>Age structure, 2024</h3>
        <p class="panel-sub">Share of the population in each band, %</p>
        ${hbarChart({ rows: AGE_STRUCTURE_2024.map((r) => ({
          label: r.band, value: r.share, display: `${oneDp(r.share)}% · ${r.people}`,
          color: r.band.includes("65") ? GOLD : r.band.includes("60") ? RED : TEAL,
        })), maxValue: 65, rowH: 40, labelW: 150 })}
        <p class="chart-foot">Source: NBS, Statistical Communiqué 2024. The 65+ band is part of the 60+ band.</p>
      </div>
    </div>
    <h2 class="section-title">People in brief</h2>
    ${factGrid(POPULATION_FACTS)}`;
}

let gdpMode = "level";

function gdpChartHtml() {
  if (gdpMode === "level") {
    return `<p class="panel-sub">Trillion yuan, current prices</p>` +
      lineChart({ series: [{ label: "GDP", color: TEAL, values: GDP_LEVEL }], xLabels: YEARS_2015_2024, unit: "tn yuan" });
  }
  return `<p class="panel-sub">Real growth, % year on year</p>` +
    barChart({ labels: YEARS_2015_2024, values: GDP_GROWTH, color: RED, unit: "%", decimals: 1 });
}

function renderEconomy() {
  view.innerHTML = `
    <div class="page-head">
      <h1>Economy</h1>
      <p class="lede">GDP reached 134.91 trillion yuan in 2024 — about US$18.9 trillion — growing 5.0%
      in real terms. Services now produce well over half of output.</p>
    </div>
    <div class="panel">
      <h3>Gross domestic product, 2015–2024</h3>
      <div class="toggle-row">
        <span class="toggle-label">Show:</span>
        <button class="seg-btn ${gdpMode === "level" ? "on" : ""}" data-gdp-mode="level" type="button">Size of the economy</button>
        <button class="seg-btn ${gdpMode === "growth" ? "on" : ""}" data-gdp-mode="growth" type="button">Growth rate</button>
      </div>
      <div id="gdp-chart">${gdpChartHtml()}</div>
      <p class="chart-foot">Source: NBS Statistical Communiqués 2015–2024. Growth is in real terms; the level is at current prices.</p>
    </div>
    <div class="two-col">
      <div class="panel">
        <h3>What the economy makes, 2024</h3>
        <p class="panel-sub">Value added by sector, share of GDP</p>
        ${donut({ parts: GDP_SECTORS, centerLabel: "134.91 trillion yuan" })}
        <p class="chart-foot">Source: NBS, Statistical Communiqué 2024.</p>
      </div>
      <div class="panel">
        <h3>The sectors in numbers</h3>
        <p class="panel-sub">Trillion yuan of value added, 2024</p>
        ${hbarChart({ rows: GDP_SECTORS.map((s) => ({
          label: s.label.split(" (")[0], value: s.value,
          display: `${s.value.toFixed(2)} tn · ${oneDp(s.share)}%`, color: s.color,
        })), maxValue: 80, rowH: 44, labelW: 120 })}
        <p class="chart-foot">Industry and construction still employ the factory workforce;
        agriculture's share has halved since 2000.</p>
      </div>
    </div>
    <h2 class="section-title">The economy in brief</h2>
    ${factGrid(ECONOMY_FACTS)}`;
  view.querySelectorAll("[data-gdp-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      gdpMode = btn.dataset.gdpMode;
      document.getElementById("gdp-chart").innerHTML = gdpChartHtml();
      view.querySelectorAll("[data-gdp-mode]").forEach((b) => b.classList.toggle("on", b === btn));
    });
  });
}

function renderSociety() {
  view.innerHTML = `
    <div class="page-head">
      <h1>Society</h1>
      <p class="lede">Incomes have doubled in a decade, consumer prices were almost flat in 2024, and
      the urban–rural income gap keeps narrowing — slowly.</p>
    </div>
    <div class="panel">
      <h3>Disposable income per capita, 2015–2024</h3>
      <p class="panel-sub">Yuan a year, nominal</p>
      ${legend([{ label: "All residents", color: INK }, { label: "Urban", color: TEAL }, { label: "Rural", color: GOLD }])}
      ${lineChart({ series: [
        { label: "All", color: INK, values: INCOME_ALL },
        { label: "Urban", color: TEAL, values: INCOME_URBAN },
        { label: "Rural", color: GOLD, values: INCOME_RURAL },
      ], xLabels: INCOME_YEARS, unit: "yuan" })}
      <p class="chart-foot">Source: NBS household survey, Statistical Communiqués 2015–2024.</p>
    </div>
    <div class="two-col">
      <div class="panel">
        <h3>Consumer price inflation</h3>
        <p class="panel-sub">CPI, % year on year</p>
        ${barChart({ labels: CPI_YEARS, values: CPI, color: GOLD, unit: "%", decimals: 1, height: 240 })}
        <p class="chart-foot">Source: NBS. Prices rose just 0.2% in both 2023 and 2024.</p>
      </div>
      <div class="panel">
        <h3>Urban unemployment</h3>
        <p class="panel-sub">Surveyed rate, annual average, %</p>
        ${lineChart({ series: [{ label: "Unemployment", color: RED, values: UNEMPLOYMENT }], xLabels: JOBS_YEARS, unit: "%", decimals: 1, height: 240 })}
        <p class="chart-foot">Source: NBS labour force survey, published from 2018.</p>
      </div>
    </div>
    <h2 class="section-title">Daily life in numbers</h2>
    ${factGrid(SOCIETY_FACTS)}`;
}

/* ---------- regions: sortable table + comparison ---------- */

let sortKey = "gdp";
let sortDir = -1;

function sortedProvinces() {
  const rows = [...PROVINCES];
  const get = (p) => sortKey === "name" ? p.name
    : sortKey === "share" ? shareOfNational(p)
    : sortKey === "perhead" ? gdpPerHead(p)
    : p[sortKey];
  rows.sort((a, b) => {
    const va = get(a), vb = get(b);
    const cmp = typeof va === "string" ? va.localeCompare(vb) : va - vb;
    return cmp * sortDir;
  });
  return rows;
}

function regionTableHtml() {
  const head = [
    ["name", "Province"], ["gdp", "GDP 2024 (bn yuan)"], ["share", "Share of national GDP"],
    ["pop", "Population, 2020 census (m)"], ["perhead", "GDP per head (yuan)*"],
  ];
  const ths = head.map(([key, label]) =>
    `<th data-sort="${key}" class="${key === "name" ? "" : "num"}">${label}${sortKey === key ? ` <span class="arrow">${sortDir === -1 ? "▼" : "▲"}</span>` : ""}</th>`).join("");
  const trs = sortedProvinces().map((p, i) => `
    <tr class="${i < 3 ? "top" : ""}">
      <td><span class="rank">${i + 1}</span> ${p.name}</td>
      <td class="num">${num(p.gdp)}</td>
      <td class="num">${oneDp(shareOfNational(p))}%</td>
      <td class="num">${p.pop.toFixed(2)}</td>
      <td class="num">${num(gdpPerHead(p))}</td>
    </tr>`).join("");
  return `<table class="data"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
}

function compareHtml(aName, bName) {
  const a = PROVINCES.find((p) => p.name === aName);
  const b = PROVINCES.find((p) => p.name === bName);
  const metrics = [
    { label: "GDP 2024", va: a.gdp, vb: b.gdp, fmt: (v) => `${num(v)} bn yuan` },
    { label: "Share of GDP", va: shareOfNational(a), vb: shareOfNational(b), fmt: (v) => `${oneDp(v)}%` },
    { label: "Population", va: a.pop, vb: b.pop, fmt: (v) => `${v.toFixed(2)} m` },
    { label: "GDP per head*", va: gdpPerHead(a), vb: gdpPerHead(b), fmt: (v) => `${num(v)} yuan` },
  ];
  return metrics.map((m) => {
    const max = Math.max(m.va, m.vb);
    return `<div class="compare-row">
      <div class="val-a">${m.fmt(m.va)}</div>
      <div>
        <div class="metric">${a.name} · ${m.label} · ${b.name}</div>
        <div class="bar-pair">
          <div class="bar-track"><div class="bar-fill a" style="width:${(m.va / max) * 100}%"></div></div>
          <div class="bar-track"><div class="bar-fill b" style="width:${(m.vb / max) * 100}%"></div></div>
        </div>
      </div>
      <div class="val-b">${m.fmt(m.vb)}</div>
    </div>`;
  }).join("");
}

function renderRegions() {
  const options = [...PROVINCES].sort((x, y) => y.gdp - x.gdp)
    .map((p) => `<option value="${p.name}">${p.name}</option>`).join("");
  view.innerHTML = `
    <div class="page-head">
      <h1>Regions</h1>
      <p class="lede">Thirty-one provinces, municipalities and autonomous regions. Guangdong's economy —
      14.16 trillion yuan — is larger than most countries'; the ten largest provinces produce
      two-thirds of national output.</p>
    </div>
    <h2 class="section-title">Compare two provinces</h2>
    <p class="section-note">Pick any two and see them side by side: output, weight in the national
    economy, population and output per head.</p>
    <div class="panel">
      <div class="compare-controls">
        <label>First province
          <select id="cmp-a">${options}</select>
        </label>
        <span class="vs-badge">VS</span>
        <label>Second province
          <select id="cmp-b">${options}</select>
        </label>
      </div>
      <div class="compare-grid" id="compare-grid"></div>
      <p class="chart-foot">Teal bars: the first province. Vermillion bars: the second. *GDP per head
      divides 2024 GDP by the 2020 census population — indicative only.</p>
    </div>
    <h2 class="section-title">All provinces</h2>
    <p class="section-note">Click a column heading to sort. GDP is the preliminary 2024 figure from
    each province's own statistical bureau.</p>
    <div class="table-wrap" id="region-table">${regionTableHtml()}</div>
    <p class="chart-foot" style="margin-top:8px">Sources: provincial statistics bureaus (GDP, 2024);
    seventh national population census (population, 2020). Provincial GDP is compiled separately
    from national GDP, so shares are indicative.</p>`;
  const selA = document.getElementById("cmp-a");
  const selB = document.getElementById("cmp-b");
  selA.value = "Guangdong";
  selB.value = "Sichuan";
  const drawCompare = () => {
    document.getElementById("compare-grid").innerHTML = compareHtml(selA.value, selB.value);
  };
  selA.addEventListener("change", drawCompare);
  selB.addEventListener("change", drawCompare);
  drawCompare();
  view.querySelectorAll("[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === "name" ? 1 : -1; }
      document.getElementById("region-table").innerHTML = regionTableHtml();
      renderRegionsTableOnly();
    });
  });
}

function renderRegionsTableOnly() {
  view.querySelectorAll("[data-sort]").forEach((th) => {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === "name" ? 1 : -1; }
      document.getElementById("region-table").innerHTML = regionTableHtml();
      renderRegionsTableOnly();
    });
  });
}

function renderSources() {
  view.innerHTML = `
    <div class="page-head">
      <h1>Sources &amp; methods</h1>
      <p class="lede">Every figure in this atlas comes from a published official source, named beside
      the figure itself. This page lists the publications and the conventions behind them.</p>
    </div>
    <ul class="source-list">${SOURCES.map((s) => `
      <li><span class="src-name">${s.name}</span><br><span class="src-what">${s.what}</span></li>`).join("")}
    </ul>
    <div class="callout"><strong>Conventions:</strong> “Trillion yuan” means 1,000 billion yuan.
    Population figures are year-end estimates except census counts. 2024 figures are preliminary
    and may be revised in the 2025 communiqué. Growth rates for GDP are in real terms; income
    growth marked “real” is adjusted for consumer prices.</div>
    <div class="panel">
      <h3>About this atlas</h3>
      <p class="panel-sub">China in Numbers is an independent reading of China's official statistics,
      built as a static site: no server, no tracking, nothing loaded from anywhere else. It is not
      affiliated with the National Bureau of Statistics.</p>
    </div>`;
}

/* ---------- router ---------- */

const ROUTES = {
  overview: renderOverview,
  population: renderPopulation,
  economy: renderEconomy,
  society: renderSociety,
  regions: renderRegions,
  sources: renderSources,
};

function currentRoute() {
  const name = (location.hash || "#/overview").replace("#/", "").split("?")[0];
  return ROUTES[name] ? name : "overview";
}

function render() {
  const route = currentRoute();
  document.querySelectorAll(".tabs a").forEach((a) => {
    a.classList.toggle("active", a.dataset.route === route);
  });
  ROUTES[route]();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);

searchInput.addEventListener("input", () => {
  if (currentRoute() !== "overview") {
    location.hash = "#/overview";
  } else {
    applySearch(searchInput.value);
  }
});
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") e.preventDefault();
});

render();
