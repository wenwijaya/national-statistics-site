// Router and page views for Statistika Nusantara. Every page is rendered
// from app/data.js by the functions below; hash routes drive navigation,
// and each control on a page updates that page in place.

import { META, YEARS, ANNUAL, yearRow, gdpGrowth, REGIONS, AGE_GROUPS, SECTORS, CPI_GROUPS, HEALTH, EDUCATION, keyIndicators } from "./data.js";
import { lineChart, barChart, hbarChart } from "./charts.js";

const root = document.getElementById("page");
const navLinks = [...document.querySelectorAll("[data-route]")];

let selectedYear = 2025;
let popChart = "line";
let sortState = { key: "population", dir: -1 };
let regionQuery = "";

function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function fmt(n, decimals = 1) {
  return Number(n).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function yearOptions() {
  return YEARS.map((y) => `<option value="${y}"${y === selectedYear ? " selected" : ""}>${y}</option>`).join("");
}

function yearPicker(label) {
  return `<label class="picker">${label} <select id="yearSelect" aria-label="${esc(label)}">${yearOptions()}</select></label>`;
}

function sourceLine() {
  return `<p class="source">Source: ${esc(META.sourceNote)} Figures are invented for this demonstration site. Last updated ${esc(META.lastUpdated)}.</p>`;
}

function statCard(ind) {
  return `<a class="card" href="#/${ind.page}"><span class="card-label">${esc(ind.label)}</span><span class="card-value">${esc(ind.value)}</span><span class="card-note">${esc(ind.note)}</span></a>`;
}

function renderOverview() {
  const row = yearRow(selectedYear);
  const growth = gdpGrowth(selectedYear);
  const cards = keyIndicators(selectedYear).map(statCard).join("");
  root.innerHTML = `
    <h1>Statistics for the Republic of Nusantara</h1>
    <p class="lede">The official statistics of a fictional island nation of ${fmt(row.population)} million people — population, economy, jobs, prices, health and education, published openly and free to reuse.</p>
    <div class="toolbar">${yearPicker("Show figures for")}<span class="hint">Changing the year updates every card and chart on this page.</span></div>
    <section aria-label="Key indicators"><div class="cards">${cards}</div></section>
    <section class="panel"><h2>Population, ${YEARS[0]}–${YEARS[YEARS.length - 1]}</h2>
      ${lineChart(ANNUAL.map((r) => ({ x: String(r.year), y: r.population })), { label: "Population in millions, 2015 to 2025" })}
      <p>Population grew from 42.1 million in 2015 to 48.6 million in 2025 — about 1.5% a year. <a href="#/population">See the population page</a>.</p></section>
    <section class="panel"><h2>Economy at a glance, ${selectedYear}</h2>
      <dl class="facts">
        <div><dt>GDP</dt><dd>NSD ${row.gdp} billion${growth === null ? "" : `, up ${fmt(growth)}% on ${selectedYear - 1}`}</dd></div>
        <div><dt>GDP per person</dt><dd>NSD ${Math.round((row.gdp * 1000) / row.population).toLocaleString("en-US")}</dd></div>
        <div><dt>Inflation</dt><dd>${fmt(row.inflation)}% a year</dd></div>
        <div><dt>Unemployment</dt><dd>${fmt(row.unemployment)}% of the labour force</dd></div>
      </dl>
      <p><a href="#/economy">Full economy figures</a> · <a href="#/regions">Compare the eight regions</a></p></section>
    ${sourceLine()}`;
  document.getElementById("yearSelect").addEventListener("change", (e) => {
    selectedYear = Number(e.target.value);
    render();
  });
}

function renderPopulation() {
  const row = yearRow(selectedYear);
  const chart = popChart === "line"
    ? lineChart(ANNUAL.map((r) => ({ x: String(r.year), y: r.population })), { label: "Population in millions, 2015 to 2025" })
    : barChart(ANNUAL.map((r) => ({ label: String(r.year).slice(2), value: r.population })), { label: "Population in millions by year", color: "#0e7a5f" });
  const rows = ANNUAL.map((r) => `<tr><td>${r.year}</td><td>${fmt(r.population)}</td><td>${fmt(((r.population / 42.1 - 1) * 100), 1)}%</td></tr>`).join("");
  root.innerHTML = `
    <h1>Population</h1>
    <p class="lede">Nusantara had ${fmt(row.population)} million residents in ${selectedYear}, living in eight regions around the capital, Kotabaru.</p>
    <div class="toolbar">${yearPicker("Year")}
      <span class="toggle" role="group" aria-label="Chart type">
        <button type="button" data-chart="line" aria-pressed="${popChart === "line"}">Line</button>
        <button type="button" data-chart="bar" aria-pressed="${popChart === "bar"}">Bars</button>
      </span></div>
    <section class="panel"><h2>Population by year, 2015–2025 (millions)</h2>${chart}</section>
    <section class="panel"><h2>Who lives here — age structure, Census 2025</h2>
      ${hbarChart(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })), { label: "Share of population by age group", max: 30 })}
      <p>Almost a quarter of the population is under 15, and 8.9% is 65 or older. The median age is 31.4 years.</p></section>
    <section class="panel"><h2>Population by year</h2>
      <table><thead><tr><th>Year</th><th>Population (millions)</th><th>Growth since 2015</th></tr></thead><tbody>${rows}</tbody></table></section>
    ${sourceLine()}`;
  document.getElementById("yearSelect").addEventListener("change", (e) => {
    selectedYear = Number(e.target.value);
    render();
  });
  root.querySelectorAll("[data-chart]").forEach((b) => b.addEventListener("click", () => {
    popChart = b.dataset.chart;
    render();
  }));
}

function renderEconomy() {
  const row = yearRow(selectedYear);
  const growth = gdpGrowth(selectedYear);
  const rows = ANNUAL.map((r) => {
    const g = gdpGrowth(r.year);
    return `<tr><td>${r.year}</td><td>${r.gdp}</td><td>${g === null ? "—" : fmt(g) + "%"}</td><td>${fmt((r.gdp * 1000) / r.population, 0)}</td></tr>`;
  }).join("");
  root.innerHTML = `
    <h1>Economy</h1>
    <p class="lede">GDP was NSD ${row.gdp} billion in ${selectedYear}${growth === null ? "" : `, growing ${fmt(growth)}% on the year before`}.</p>
    <div class="toolbar">${yearPicker("Year")}</div>
    <section class="panel"><h2>GDP, 2015–2025 (billion NSD)</h2>
      ${barChart(ANNUAL.map((r) => ({ label: String(r.year).slice(2), value: r.gdp })), { label: "GDP in billion Nusantara dollars by year" })}</section>
    <section class="panel"><h2>GDP and growth by year</h2>
      <table><thead><tr><th>Year</th><th>GDP (bn NSD)</th><th>Growth</th><th>GDP per person (NSD)</th></tr></thead><tbody>${rows}</tbody></table></section>
    <section class="panel"><h2>What the economy makes</h2>
      <p>Services produce 54% of output, industry 31% and agriculture 15%. The largest industries are food processing, textiles, electronics assembly and tourism, which brought 4.2 million visitors in 2025.</p>
      <p>Exports in 2025 were NSD 148 billion — mostly palm products, garments and electronics — against imports of NSD 139 billion.</p></section>
    ${sourceLine()}`;
  document.getElementById("yearSelect").addEventListener("change", (e) => {
    selectedYear = Number(e.target.value);
    render();
  });
}

function renderEmployment() {
  const row = yearRow(selectedYear);
  root.innerHTML = `
    <h1>Employment</h1>
    <p class="lede">Unemployment was ${fmt(row.unemployment)}% in ${selectedYear}. The labour force is 26.9 million people; 25.6 million are in work.</p>
    <div class="toolbar">${yearPicker("Year")}</div>
    <section class="panel"><h2>Unemployment rate, 2015–2025 (%)</h2>
      ${lineChart(ANNUAL.map((r) => ({ x: String(r.year), y: r.unemployment })), { label: "Unemployment rate in percent, 2015 to 2025", min: 0 })}</section>
    <section class="panel"><h2>Where people work, 2025</h2>
      ${hbarChart(SECTORS.map((s) => ({ label: s.sector, value: s.share })), { label: "Share of workers by sector", max: 60 })}
      <p>Services employ just over half of all workers. Agriculture still employs 18%, down from 24% in 2015, as workers move to towns.</p></section>
    <section class="panel"><h2>Unemployment by region, 2025</h2>
      <table><thead><tr><th>Region</th><th>Unemployment</th></tr></thead><tbody>
      ${[...REGIONS].sort((a, b) => a.unemployment - b.unemployment).map((r) => `<tr><td>${esc(r.name)}</td><td>${fmt(r.unemployment)}%</td></tr>`).join("")}
      </tbody></table></section>
    ${sourceLine()}`;
  document.getElementById("yearSelect").addEventListener("change", (e) => {
    selectedYear = Number(e.target.value);
    render();
  });
}

function renderPrices() {
  const row = yearRow(selectedYear);
  const rows = CPI_GROUPS.map((g) => `<tr><td>${esc(g.group)}</td><td>${fmt(g.index)}</td><td>${g.change > 0 ? "+" : ""}${fmt(g.change)}%</td></tr>`).join("");
  root.innerHTML = `
    <h1>Prices &amp; inflation</h1>
    <p class="lede">Consumer prices rose ${fmt(row.inflation)}% in the year to October ${selectedYear}. The CPI index (2020 = 100) stands at ${fmt(row.cpi)}.</p>
    <div class="toolbar">${yearPicker("Year")}</div>
    <section class="panel"><h2>Inflation, 2015–2025 (% a year)</h2>
      ${barChart(ANNUAL.map((r) => ({ label: String(r.year).slice(2), value: r.inflation })), { label: "Annual inflation in percent by year", color: "#c98a1b" })}</section>
    <section class="panel"><h2>What got more expensive — CPI groups, October 2025</h2>
      <p>Click a column heading to sort the table.</p>
      <table id="cpiTable"><thead><tr>
        <th><button type="button" data-sort="group">Group</button></th>
        <th><button type="button" data-sort="index">Index (2020 = 100)</button></th>
        <th><button type="button" data-sort="change">Change on a year ago</button></th>
      </tr></thead><tbody>${rows}</tbody></table></section>
    <section class="panel"><h2>How to read the CPI</h2>
      <p>The basket tracks about 420 goods and services priced monthly in 24 towns. Food carries the largest weight (31%), so a bad harvest moves the headline rate more than any other group.</p></section>
    ${sourceLine()}`;
  document.getElementById("yearSelect").addEventListener("change", (e) => {
    selectedYear = Number(e.target.value);
    render();
  });
  const table = document.getElementById("cpiTable");
  let cpiSort = { key: "index", dir: -1 };
  table.querySelectorAll("[data-sort]").forEach((btn) => btn.addEventListener("click", () => {
    const key = btn.dataset.sort;
    cpiSort = { key, dir: cpiSort.key === key ? -cpiSort.dir : key === "group" ? 1 : -1 };
    const sorted = [...CPI_GROUPS].sort((a, b) => {
      const av = a[key];
      const bv = b[key];
      return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * cpiSort.dir;
    });
    table.querySelector("tbody").innerHTML = sorted.map((g) => `<tr><td>${esc(g.group)}</td><td>${fmt(g.index)}</td><td>${g.change > 0 ? "+" : ""}${fmt(g.change)}%</td></tr>`).join("");
  }));
}

function renderHealth() {
  const row = yearRow(selectedYear);
  root.innerHTML = `
    <h1>Health</h1>
    <p class="lede">Life expectancy at birth is ${fmt(row.lifeExpectancy)} years in ${selectedYear}, up from 71.2 years in 2015.</p>
    <div class="toolbar">${yearPicker("Year")}</div>
    <section class="panel"><h2>Life expectancy, 2015–2025 (years)</h2>
      ${lineChart(ANNUAL.map((r) => ({ x: String(r.year), y: r.lifeExpectancy })), { label: "Life expectancy in years, 2015 to 2025", min: 70, max: 76 })}</section>
    <section class="panel"><h2>Health services, 2025</h2>
      <dl class="facts">
        <div><dt>Hospital beds</dt><dd>${fmt(HEALTH.hospitalBedsPer10k)} per 10,000 people</dd></div>
        <div><dt>Doctors</dt><dd>${fmt(HEALTH.doctorsPer10k)} per 10,000 people</dd></div>
        <div><dt>Nurses</dt><dd>${fmt(HEALTH.nursesPer10k)} per 10,000 people</dd></div>
        <div><dt>Infant mortality</dt><dd>${fmt(HEALTH.infantMortalityPer1000)} per 1,000 live births</dd></div>
        <div><dt>Under-five mortality</dt><dd>${fmt(HEALTH.underFiveMortalityPer1000)} per 1,000 live births</dd></div>
        <div><dt>Health spending</dt><dd>${fmt(HEALTH.healthSpendingShareOfGdp)}% of GDP</dd></div>
      </dl>
      <p>The leading causes of death are heart disease, stroke and respiratory illness. 94% of births now take place in a health facility, up from 81% in 2015.</p></section>
    ${sourceLine()}`;
  document.getElementById("yearSelect").addEventListener("change", (e) => {
    selectedYear = Number(e.target.value);
    render();
  });
}

function renderEducation() {
  const row = yearRow(selectedYear);
  root.innerHTML = `
    <h1>Education</h1>
    <p class="lede">Adult literacy is ${fmt(row.literacy)}% in ${selectedYear}. Primary enrolment is near universal; secondary enrolment reached ${fmt(row.secondaryEnrolment)}%.</p>
    <div class="toolbar">${yearPicker("Year")}</div>
    <section class="panel"><h2>Enrolment, 2015–2025 (%)</h2>
      ${lineChart(ANNUAL.map((r) => ({ x: String(r.year), y: r.secondaryEnrolment })), { label: "Secondary enrolment in percent, 2015 to 2025", min: 80, max: 95 })}
      <p>Secondary enrolment climbed from 84.3% in 2015 to 91.7% in 2025. Primary enrolment has held above 98% for the whole decade.</p></section>
    <section class="panel"><h2>Education in 2025</h2>
      <dl class="facts">
        <div><dt>Adult literacy</dt><dd>${fmt(EDUCATION.literacy)}%</dd></div>
        <div><dt>Primary enrolment</dt><dd>${fmt(EDUCATION.primaryEnrolment)}%</dd></div>
        <div><dt>Secondary enrolment</dt><dd>${fmt(EDUCATION.secondaryEnrolment)}%</dd></div>
        <div><dt>Tertiary enrolment</dt><dd>${fmt(EDUCATION.tertiaryEnrolment)}% of 19–23 year olds</dd></div>
        <div><dt>Mean years of schooling</dt><dd>${fmt(EDUCATION.meanYearsSchooling)} years</dd></div>
        <div><dt>Pupils per primary teacher</dt><dd>${fmt(EDUCATION.pupilTeacherPrimary)}</dd></div>
        <div><dt>Schools</dt><dd>${EDUCATION.schools.toLocaleString("en-US")}</dd></div>
      </dl></section>
    ${sourceLine()}`;
  document.getElementById("yearSelect").addEventListener("change", (e) => {
    selectedYear = Number(e.target.value);
    render();
  });
}

function regionRows(list) {
  return list.map((r) => `<tr><td>${esc(r.name)}</td><td>${fmt(r.population)}</td><td>${r.gdpPerCapita.toLocaleString("en-US")}</td><td>${fmt(r.unemployment)}%</td><td>${fmt(r.lifeExpectancy)}</td><td>${r.urban}%</td></tr>`).join("");
}

function renderRegions() {
  const filtered = REGIONS.filter((r) => r.name.toLowerCase().includes(regionQuery));
  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortState.key];
    const bv = b[sortState.key];
    return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * sortState.dir;
  });
  root.innerHTML = `
    <h1>Regions</h1>
    <p class="lede">Nusantara has eight regions. Arunika, around the capital Kotabaru, holds a fifth of the population and the highest incomes; Halimun in the far north is the smallest and poorest.</p>
    <div class="toolbar">
      <label class="picker">Search regions <input id="regionSearch" type="search" value="${esc(regionQuery)}" placeholder="Type a region name" aria-label="Search regions"></label>
      <span class="hint">${filtered.length} of 8 regions shown. Click a column heading to sort.</span></div>
    <section class="panel"><h2>Population by region, 2025 (millions)</h2>
      ${barChart(REGIONS.map((r) => ({ label: r.name.slice(0, 4), value: r.population })), { label: "Population in millions by region" })}</section>
    <section class="panel"><h2>All regions, 2025</h2>
      <table id="regionTable"><thead><tr>
        <th><button type="button" data-sort="name">Region</button></th>
        <th><button type="button" data-sort="population">Population (m)</button></th>
        <th><button type="button" data-sort="gdpPerCapita">GDP per person (NSD)</button></th>
        <th><button type="button" data-sort="unemployment">Unemployment</button></th>
        <th><button type="button" data-sort="lifeExpectancy">Life expectancy</button></th>
        <th><button type="button" data-sort="urban">Urban share</button></th>
      </tr></thead><tbody>${regionRows(sorted)}</tbody></table></section>
    ${sourceLine()}`;
  const search = document.getElementById("regionSearch");
  search.addEventListener("input", () => {
    regionQuery = search.value.trim().toLowerCase();
    renderRegionsKeepFocus();
  });
  root.querySelectorAll("[data-sort]").forEach((btn) => btn.addEventListener("click", () => {
    const key = btn.dataset.sort;
    sortState = { key, dir: sortState.key === key ? -sortState.dir : key === "name" ? 1 : -1 };
    render();
  }));
}

// Re-render the regions table without losing the search box focus.
function renderRegionsKeepFocus() {
  const pos = document.getElementById("regionSearch").selectionStart;
  renderRegions();
  const box = document.getElementById("regionSearch");
  box.focus();
  box.setSelectionRange(pos, pos);
}

const PAGES = {
  "": renderOverview,
  population: renderPopulation,
  economy: renderEconomy,
  employment: renderEmployment,
  prices: renderPrices,
  health: renderHealth,
  education: renderEducation,
  regions: renderRegions,
};

function render() {
  const route = location.hash.replace(/^#\/?/, "").split("/")[0];
  const page = PAGES[route] ?? renderOverview;
  navLinks.forEach((a) => {
    const r = a.dataset.route;
    a.setAttribute("aria-current", (r === route || (r === "" && route === "")) ? "page" : "false");
  });
  page();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
