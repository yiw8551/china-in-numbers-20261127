/* Hand-drawn SVG charts for China in Numbers. Every function returns an SVG
   string sized by a viewBox, so charts scale from phone to desktop. No
   library: the whole chart layer is these five builders. */

const FONT = "font-family:inherit";

function niceCeil(v) {
  if (v <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10;
  return step * pow;
}

function fmt(v, decimals) {
  return v.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function axes(width, height, pad, max, decimals, unit) {
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  let out = "";
  for (let i = 0; i <= 4; i++) {
    const val = (max / 4) * i;
    const y = pad.top + plotH - (plotH * i) / 4;
    out += `<line class="chart-grid" x1="${pad.left}" y1="${y}" x2="${pad.left + plotW}" y2="${y}"/>`;
    out += `<text class="chart-tick" x="${pad.left - 7}" y="${y + 4}" text-anchor="end">${fmt(val, decimals)}${i === 4 && unit ? " " + unit : ""}</text>`;
  }
  out += `<line class="chart-axis" x1="${pad.left}" y1="${pad.top + plotH}" x2="${pad.left + plotW}" y2="${pad.top + plotH}"/>`;
  return out;
}

/* Multi-series line chart. series: [{label, color, values}], xLabels: years. */
export function lineChart({ series, xLabels, unit = "", decimals = 0, width = 720, height = 300 }) {
  const pad = { left: 52, right: 58, top: 14, bottom: 28 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceCeil(Math.max(...series.flatMap((s) => s.values)) * 1.08);
  const x = (i) => pad.left + (plotW * i) / (xLabels.length - 1);
  const y = (v) => pad.top + plotH - (v / max) * plotH;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart">`;
  out += axes(width, height, pad, max, decimals, unit);
  xLabels.forEach((lab, i) => {
    if (i % 2 === 0 || i === xLabels.length - 1) {
      out += `<text class="chart-tick" x="${x(i)}" y="${height - 8}" text-anchor="middle">${lab}</text>`;
    }
  });
  for (const s of series) {
    const pts = s.values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
    out += `<polyline class="chart-line" points="${pts}" stroke="${s.color}"/>`;
    s.values.forEach((v, i) => {
      out += `<circle class="chart-dot" cx="${x(i)}" cy="${y(v)}" r="3.2" fill="${s.color}"/>`;
    });
    const last = s.values[s.values.length - 1];
    out += `<text class="chart-endlabel" x="${x(xLabels.length - 1) + 8}" y="${y(last) + 4}" fill="${s.color}">${fmt(last, decimals)}</text>`;
  }
  return out + "</svg>";
}

/* Single-series vertical bars. */
export function barChart({ labels, values, color = "#1e6f6a", unit = "", decimals = 0, width = 720, height = 280 }) {
  const pad = { left: 52, right: 14, top: 20, bottom: 28 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceCeil(Math.max(...values) * 1.12);
  const slot = plotW / values.length;
  const bw = Math.min(46, slot * 0.62);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">`;
  out += axes(width, height, pad, max, decimals, unit);
  values.forEach((v, i) => {
    const cx = pad.left + slot * i + slot / 2;
    const h = (v / max) * plotH;
    const yTop = pad.top + plotH - h;
    out += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>`;
    out += `<text class="chart-barlabel" x="${cx}" y="${yTop - 5}" text-anchor="middle">${fmt(v, decimals)}</text>`;
    out += `<text class="chart-tick" x="${cx}" y="${height - 8}" text-anchor="middle">${labels[i]}</text>`;
  });
  return out + "</svg>";
}

/* Two-series grouped vertical bars (e.g. births vs deaths). */
export function groupedBars({ labels, a, b, colorA = "#1e6f6a", colorB = "#b3371f", unit = "", decimals = 1, width = 720, height = 300 }) {
  const pad = { left: 52, right: 14, top: 20, bottom: 28 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const max = niceCeil(Math.max(...a.values, ...b.values) * 1.12);
  const slot = plotW / labels.length;
  const bw = Math.min(26, slot * 0.34);
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Grouped bar chart">`;
  out += axes(width, height, pad, max, decimals, unit);
  labels.forEach((lab, i) => {
    const cx = pad.left + slot * i + slot / 2;
    const draw = (v, off, color) => {
      const h = (v / max) * plotH;
      const yTop = pad.top + plotH - h;
      return `<rect x="${(cx + off).toFixed(1)}" y="${yTop.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" rx="2.5" fill="${color}"/>` +
        `<text class="chart-barlabel" x="${(cx + off + bw / 2).toFixed(1)}" y="${yTop - 5}" text-anchor="middle">${fmt(v, decimals)}</text>`;
    };
    out += draw(a.values[i], -bw - 1.5, colorA);
    out += draw(b.values[i], 1.5, colorB);
    out += `<text class="chart-tick" x="${cx}" y="${height - 8}" text-anchor="middle">${lab}</text>`;
  });
  return out + "</svg>";
}

/* Donut of parts: [{label, value, share, color}]. */
export function donut({ parts, centerLabel, width = 340, height = 300 }) {
  const cx = width / 2, cy = height / 2, r = 104, stroke = 40;
  const C = 2 * Math.PI * r;
  let acc = 0;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Donut chart">`;
  for (const p of parts) {
    const frac = p.share / 100;
    const dash = frac * C;
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${stroke}" ` +
      `stroke-dasharray="${dash.toFixed(1)} ${(C - dash).toFixed(1)}" stroke-dashoffset="${(-acc * C).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`;
    acc += frac;
  }
  out += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" style="font-size:15px;font-weight:700;fill:#1e2a30;${FONT}">GDP 2024</text>`;
  out += `<text x="${cx}" y="${cy + 17}" text-anchor="middle" style="font-size:12.5px;fill:#4c5a60;${FONT}">${centerLabel}</text>`;
  return out + "</svg>";
}

/* Horizontal bars: [{label, value, display, color}] — for rankings and shares. */
export function hbarChart({ rows, maxValue, width = 720, rowH = 34, labelW = 168 }) {
  const height = rows.length * rowH + 8;
  const plotW = width - labelW - 92;
  let out = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Horizontal bar chart">`;
  rows.forEach((row, i) => {
    const y = i * rowH + 6;
    const w = Math.max(3, (row.value / maxValue) * plotW);
    out += `<text class="chart-barlabel" x="${labelW - 10}" y="${y + rowH / 2 + 1}" text-anchor="end" style="font-size:13px">${row.label}</text>`;
    out += `<rect x="${labelW}" y="${y + 4}" width="${w.toFixed(1)}" height="${rowH - 12}" rx="4" fill="${row.color || "#1e6f6a"}"/>`;
    out += `<text class="chart-barlabel" x="${labelW + w + 8}" y="${y + rowH / 2 + 1}" style="font-size:13px;font-weight:650">${row.display}</text>`;
  });
  return out + "</svg>";
}

export function legend(items) {
  return `<div class="legend">${items.map((i) => `<span><span class="swatch" style="background:${i.color}"></span>${i.label}</span>`).join("")}</div>`;
}
