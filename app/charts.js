// StatAtlas charts — small dependency-free SVG helpers.
// Every function returns an SVG string; nothing here touches the network
// or the DOM, so the charts render identically on every load.

const INK = '#12324a';
const TEAL = '#0e7c7b';
const AMBER = '#e8a838';
const GRID = '#d9dee3';
const MUTED = '#5d6b78';

function niceNumber(value, format) {
  if (format === 'int') return Math.round(value).toLocaleString('en-US');
  if (format === 'one-decimal') return value.toFixed(1);
  return String(value);
}

// Line chart for a five-year series. `points` is [{year, value}], `format`
// picks how axis labels are written ('int' or 'one-decimal').
export function lineChart({ points, format = 'int', width = 640, height = 260, color = TEAL, label = '' }) {
  const padLeft = 64;
  const padRight = 16;
  const padTop = 18;
  const padBottom = 30;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const values = points.map((p) => p.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const span = max - min;
  min -= span * 0.12;
  max += span * 0.12;

  const x = (i) => padLeft + (i / (points.length - 1)) * plotW;
  const y = (v) => padTop + (1 - (v - min) / (max - min)) * plotH;

  const gridLines = [0, 0.5, 1].map((f) => {
    const gv = min + (max - min) * f;
    const gy = y(gv);
    return `<line x1="${padLeft}" y1="${gy}" x2="${width - padRight}" y2="${gy}" stroke="${GRID}" stroke-width="1"/><text x="${padLeft - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${niceNumber(gv, format)}</text>`;
  }).join('');

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1).toFixed(1)},${padTop + plotH} L${x(0).toFixed(1)},${padTop + plotH} Z`;

  const dots = points.map((p, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(p.value).toFixed(1)}" r="4" fill="${color}" stroke="#fff" stroke-width="1.5"/>`).join('');
  const yearLabels = points.map((p, i) => `<text x="${x(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${p.year}</text>`).join('');
  // Value labels sit above each point. The first and last anchor inward so
  // they never run into the y-axis labels or the chart edge.
  const valueLabels = points.map((p, i) => {
    const anchor = i === 0 ? 'start' : (i === points.length - 1 ? 'end' : 'middle');
    const lx = i === 0 ? x(i) + 8 : (i === points.length - 1 ? x(i) - 8 : x(i));
    return `<text x="${lx.toFixed(1)}" y="${(y(p.value) - 10).toFixed(1)}" text-anchor="${anchor}" font-size="11" font-weight="600" fill="${INK}">${niceNumber(p.value, format)}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" style="width:100%;height:auto;display:block">${gridLines}<path d="${area}" fill="${color}" opacity="0.08"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${yearLabels}${valueLabels}</svg>`;
}

// Horizontal bar list for rankings and comparisons.
// `rows` is [{label, value, color?}]; `format` writes the value labels.
export function barChart({ rows, format = 'int', width = 640, barHeight = 26, gap = 12, labelWidth = 150, color = TEAL, highlight = null, label = '' }) {
  const valueMax = Math.max(...rows.map((r) => r.value), 1);
  const plotW = width - labelWidth - 70;
  const height = rows.length * (barHeight + gap) + 8;

  const body = rows.map((row, i) => {
    const y = 8 + i * (barHeight + gap);
    const barW = Math.max(2, (row.value / valueMax) * plotW);
    const fill = highlight && row.label === highlight ? AMBER : (row.color ?? color);
    const weight = highlight && row.label === highlight ? '700' : '400';
    return `<text x="0" y="${y + barHeight / 2 + 4}" font-size="13" fill="${INK}" font-weight="${weight}">${escapeHtml(row.label)}</text>` +
      `<rect x="${labelWidth}" y="${y}" width="${barW.toFixed(1)}" height="${barHeight}" rx="4" fill="${fill}"/>` +
      `<text x="${labelWidth + barW + 8}" y="${y + barHeight / 2 + 4}" font-size="12" fill="${MUTED}">${niceNumber(row.value, format)}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" style="width:100%;height:auto;display:block">${body}</svg>`;
}

// Small donut for a single share (used on the home page for world share).
export function donut({ share, label, color = TEAL, size = 120 }) {
  const r = 46;
  const circumference = 2 * Math.PI * r;
  const shown = Math.max(0, Math.min(1, share)) * circumference;
  const cx = size / 2;
  const cy = size / 2;
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${label}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${GRID}" stroke-width="14"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="14" stroke-dasharray="${shown.toFixed(1)} ${circumference.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="round"/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="20" font-weight="700" fill="${INK}">${(share * 100).toFixed(1)}%</text></svg>`;
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
