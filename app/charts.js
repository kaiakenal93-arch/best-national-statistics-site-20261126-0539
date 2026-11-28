// Statistik Indonesia — SVG chart builders.
// Pure functions: data in, SVG string out. No libraries, no network, no fonts
// loaded from anywhere. All charts are drawn from the numbers in data.js.

const TEAL = '#0f4c4c';
const AMBER = '#e8a33d';
const GREEN = '#7fb069';
const GRID = '#e3ddd0';
const AXIS = '#8a8378';
const TEXT = '#22303c';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Line chart over YEARS with one series of values.
// opts: { width, height, color, format, ymin, ymax, yTicks }
// Renders gridlines, y labels, x labels every year, a zero line when the
// range spans zero, dots on every point and the last value as a label.
export function lineChart(years, values, opts) {
  const w = opts.width || 560;
  const h = opts.height || 240;
  const padL = 52, padR = 64, padT = 14, padB = 28;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  let lo = opts.ymin !== undefined ? opts.ymin : Math.min(...values);
  let hi = opts.ymax !== undefined ? opts.ymax : Math.max(...values);
  if (lo === hi) { lo -= 1; hi += 1; }
  const span = hi - lo;
  lo -= span * 0.08;
  const hi2 = hi + span * 0.08;
  const y = (v) => padT + innerH * (1 - (v - lo) / (hi2 - lo));
  const x = (i) => padL + innerW * (i / (values.length - 1));
  const fmt = opts.format || ((v) => String(v));
  const ticks = opts.yTicks || 4;
  let g = '';
  for (let t = 0; t <= ticks; t++) {
    const v = lo + (hi2 - lo) * (t / ticks);
    const yy = y(v);
    g += `<line x1="${padL}" y1="${yy.toFixed(1)}" x2="${w - padR}" y2="${yy.toFixed(1)}" stroke="${GRID}" stroke-width="1"/>`;
    g += `<text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${AXIS}">${esc(fmt(v))}</text>`;
  }
  if (lo < 0 && hi2 > 0) {
    g += `<line x1="${padL}" y1="${y(0).toFixed(1)}" x2="${w - padR}" y2="${y(0).toFixed(1)}" stroke="${AXIS}" stroke-width="1" stroke-dasharray="3 3"/>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  g += `<polyline points="${pts}" fill="none" stroke="${opts.color || TEAL}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  values.forEach((v, i) => {
    g += `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="3.2" fill="${opts.color || TEAL}"><title>${years[i]}: ${esc(fmt(v))}</title></circle>`;
  });
  const last = values[values.length - 1];
  g += `<text x="${(x(values.length - 1) + 8).toFixed(1)}" y="${(y(last) + 4).toFixed(1)}" font-size="13" font-weight="700" fill="${opts.color || TEAL}">${esc(fmt(last))}</text>`;
  let xl = '';
  years.forEach((yr, i) => {
    if (i % 2 === 0 || i === years.length - 1) {
      xl += `<text x="${x(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="11" fill="${AXIS}">${yr}</text>`;
    }
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Line chart">${g}${xl}</svg>`;
}

// Horizontal bar chart for provinces: rows of label + bar + value.
export function hbarChart(rows, opts) {
  const w = opts.width || 560;
  const rowH = opts.rowHeight || 34;
  const labelW = opts.labelWidth || 132;
  const h = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value));
  const barMax = w - labelW - 64;
  let g = '';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bw = Math.max(2, (r.value / max) * barMax);
    g += `<text x="0" y="${y + 15}" font-size="12.5" fill="${TEXT}">${esc(r.label)}</text>`;
    g += `<rect x="${labelW}" y="${y + 4}" width="${bw.toFixed(1)}" height="18" rx="3" fill="${r.color || TEAL}"><title>${esc(r.label)}: ${esc(r.valueText)}</title></rect>`;
    g += `<text x="${labelW + bw + 8}" y="${y + 18}" font-size="12.5" font-weight="700" fill="${TEXT}">${esc(r.valueText)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="Bar chart">${g}</svg>`;
}

// Donut chart: segments of { label, value, color }. Centre shows the total.
export function donut(segments, opts) {
  const size = opts.size || 220;
  const cx = size / 2, cy = size / 2;
  const r = size / 2 - 14, inner = r - 26;
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  let a0 = -Math.PI / 2;
  let paths = '';
  segments.forEach((seg) => {
    const frac = seg.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${seg.color}"><title>${esc(seg.label)}: ${seg.value}%</title></path>`;
    a0 = a1;
  });
  const centre = `<text x="${cx}" y="${cy - 2}" text-anchor="middle" font-size="26" font-weight="700" fill="${TEAL}">${total.toFixed(1)}%</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="${AXIS}">of population</text>`;
  return `<svg viewBox="0 0 ${size} ${size}" width="100%" style="max-width:${size}px" role="img" aria-label="Donut chart">${paths}${centre}</svg>`;
}

// Small inline bar used on Health & Education cards: one value against a
// 0–100 scale with a marker and a label.
export function meterBar(value, max, color) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return `<div class="meter" role="img" aria-label="${value} out of ${max}"><div class="meter-fill" style="width:${pct.toFixed(1)}%;background:${color}"></div></div>`;
}

// Legend row for a donut: coloured dot + label + value per segment.
export function donutLegend(segments) {
  return '<ul class="legend">' + segments.map((seg) =>
    `<li><span class="dot" style="background:${seg.color}"></span>${esc(seg.label)} — <strong>${seg.value}%</strong>${seg.derived ? ' <span class="fine">(derived remainder)</span>' : ''}</li>`
  ).join('') + '</ul>';
}
