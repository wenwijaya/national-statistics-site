// Small hand-written SVG charts. No chart library is used: each function
// takes plain numbers and returns an SVG string the page inserts as HTML.
// All charts scale to their container and label their axes in plain text.

const INK = "#1d3a5f";
const GRID = "#d9e2ec";
const ACCENT = "#0e7a5f";
const ACCENT2 = "#c98a1b";
const MUTED = "#5a6b7d";

function esc(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

function niceMax(values) {
  const top = Math.max(...values);
  if (top <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(top));
  return Math.ceil(top / power) * power;
}

function axisLabels(min, max, steps) {
  const labels = [];
  for (let i = 0; i <= steps; i += 1) labels.push(min + ((max - min) * i) / steps);
  return labels;
}

// A line chart: points is [{x: label, y: number}], title is read by
// screen readers through role="img" and aria-label.
export function lineChart(points, opts = {}) {
  const width = 640;
  const height = 300;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const ys = points.map((p) => p.y);
  const min = opts.min ?? Math.min(0, ...ys);
  const max = opts.max ?? niceMax(ys);
  const span = max - min || 1;
  const xAt = (i) => padL + ((width - padL - padR) * i) / Math.max(1, points.length - 1);
  const yAt = (v) => padT + ((height - padT - padB) * (1 - (v - min) / span));
  const grid = axisLabels(min, max, 4)
    .map((v) => `<line x1="${padL}" y1="${yAt(v)}" x2="${width - padR}" y2="${yAt(v)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${yAt(v) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(v.toLocaleString("en-US", { maximumFractionDigits: 1 }))}</text>`)
    .join("");
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${xAt(i).toFixed(1)},${yAt(p.y).toFixed(1)}`).join(" ");
  const dots = points
    .map((p, i) => `<circle cx="${xAt(i)}" cy="${yAt(p.y)}" r="3.5" fill="${ACCENT}"><title>${esc(p.x)}: ${esc(p.y)}</title></circle>`)
    .join("");
  const xLabels = points
    .map((p, i) => ({ p, i }))
    .filter(({ i }) => i % 2 === 0 || i === points.length - 1)
    .map(({ p, i }) => `<text x="${xAt(i)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`)
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label ?? "Line chart")}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto;display:block">${grid}<path d="${path}" fill="none" stroke="${ACCENT}" stroke-width="2.5"/>${dots}${xLabels}</svg>`;
}

// A vertical bar chart: bars is [{label, value}]. The `color` option
// picks the single fill colour for every bar.
export function barChart(bars, opts = {}) {
  const width = 640;
  const height = 300;
  const padL = 52;
  const padR = 14;
  const padT = 18;
  const padB = 34;
  const max = opts.max ?? niceMax(bars.map((b) => b.value));
  const slot = (width - padL - padR) / bars.length;
  const barW = Math.min(46, slot * 0.62);
  const yAt = (v) => padT + ((height - padT - padB) * (1 - v / max));
  const grid = axisLabels(0, max, 4)
    .map((v) => `<line x1="${padL}" y1="${yAt(v)}" x2="${width - padR}" y2="${yAt(v)}" stroke="${GRID}" stroke-width="1"/><text x="${padL - 8}" y="${yAt(v) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${esc(v.toLocaleString("en-US", { maximumFractionDigits: 0 }))}</text>`)
    .join("");
  const rects = bars
    .map((b, i) => {
      const x = padL + slot * i + (slot - barW) / 2;
      return `<rect x="${x.toFixed(1)}" y="${yAt(b.value).toFixed(1)}" width="${barW.toFixed(1)}" height="${(height - padB - yAt(b.value)).toFixed(1)}" fill="${opts.color ?? ACCENT}" rx="2"><title>${esc(b.label)}: ${esc(b.value)}</title></rect><text x="${(x + barW / 2).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(b.label)}</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label ?? "Bar chart")}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto;display:block">${grid}${rects}</svg>`;
}

// A horizontal bar chart, used for shares that read better as rows.
export function hbarChart(rows, opts = {}) {
  const rowH = 34;
  const height = Math.max(120, rows.length * rowH + 46);
  const width = 640;
  const padL = 150;
  const padR = 56;
  const max = opts.max ?? niceMax(rows.map((r) => r.value));
  const bars = rows
    .map((r, i) => {
      const y = 14 + i * rowH;
      const w = ((width - padL - padR) * r.value) / max;
      return `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="${INK}">${esc(r.label)}</text><rect x="${padL}" y="${y}" width="${Math.max(2, w).toFixed(1)}" height="20" fill="${opts.color ?? ACCENT2}" rx="2"><title>${esc(r.label)}: ${esc(r.value)}%</title></rect><text x="${padL + Math.max(2, w) + 8}" y="${y + 15}" font-size="12" fill="${INK}">${esc(r.value)}%</text>`;
    })
    .join("");
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label ?? "Horizontal bar chart")}" preserveAspectRatio="xMidYMid meet" style="width:100%;height:auto;display:block">${bars}</svg>`;
}
