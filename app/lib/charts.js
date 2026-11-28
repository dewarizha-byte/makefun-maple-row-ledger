// Hand-built SVG charts: no libraries, no network, just strings the DOM can use.

// Vertical bar chart. data: [{ label, value, color, dim? }].
export function barChart(data, { width = 560, height = 240, unit = '$' } = {}) {
  const pad = { top: 24, right: 12, bottom: 34, left: 52 };
  const max = Math.max(...data.map(d => d.value)) * 1.1 || 1;
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const gap = 18;
  const barW = (innerW - gap * (data.length - 1)) / data.length;

  const gridlines = [0, 0.5, 1].map(f => {
    const y = pad.top + innerH - innerH * f;
    const val = Math.round(max * f);
    return `<line x1="${pad.left}" y1="${y}" x2="${width - pad.right}" y2="${y}" class="chart-grid"/>
      <text x="${pad.left - 6}" y="${y + 4}" text-anchor="end" class="chart-tick">$${val.toLocaleString('en-US')}</text>`;
  }).join('');

  const bars = data.map((d, i) => {
    const h = Math.max(2, (d.value / max) * innerH);
    const x = pad.left + i * (barW + gap);
    const y = pad.top + innerH - h;
    const cls = d.dim ? 'chart-bar dim' : 'chart-bar';
    return `<rect class="${cls}" x="${x}" y="${y}" width="${barW}" height="${h}" fill="${d.color}" rx="3"/>
      <text x="${x + barW / 2}" y="${y - 7}" text-anchor="middle" class="chart-value">${d.display ?? d.value.toLocaleString('en-US')}</text>
      <text x="${x + barW / 2}" y="${height - 10}" text-anchor="middle" class="chart-label">${d.label}</text>`;
  }).join('');

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${unit} bar chart" class="chart">${gridlines}${bars}</svg>`;
}

// Progress ring for savings goals. progress 0..100.
export function ringChart(progress, color = '#2f5233', size = 96) {
  const r = (size - 12) / 2;
  const c = 2 * Math.PI * r;
  const filled = (Math.min(progress, 100) / 100) * c;
  return `<svg viewBox="0 0 ${size} ${size}" class="ring" role="img" aria-label="${progress}% funded">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--rule)" stroke-width="8"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="8"
      stroke-linecap="round" stroke-dasharray="${filled} ${c}" transform="rotate(-90 ${size / 2} ${size / 2})"/>
    <text x="50%" y="54%" text-anchor="middle" class="ring-label">${progress}%</text>
  </svg>`;
}
