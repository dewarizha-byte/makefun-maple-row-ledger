// Reports page: three-month spending chart, a category breakdown table and
// the biggest month-over-month changes, all derived from the ledger.

import { months, monthLabels, spentByCategory, monthSpend, categoryColors, categories } from '../data.js';
import { usd } from '../lib/format.js';
import { barChart } from '../lib/charts.js';

export function renderReports(main) {
  const totals = months.map(m => ({ month: m, spend: monthSpend(m) }));
  const chartData = totals.map((t, i) => ({
    label: monthLabels[t.month].replace(' 2026', ''),
    value: t.spend,
    color: i === totals.length - 1 ? '#2f5233' : '#5d7a5e',
    display: usd(t.spend),
  }));

  // Per-category change, Sep -> Nov.
  const sep = spentByCategory('2026-09');
  const nov = spentByCategory('2026-11');
  const changes = categories
    .map(c => ({ cat: c, from: sep[c] ?? 0, to: nov[c] ?? 0, delta: (nov[c] ?? 0) - (sep[c] ?? 0) }))
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
  const notable = changes.filter(c => Math.abs(c.delta) >= 5).slice(0, 4);

  const maxCat = Math.max(...categories.map(c => nov[c] ?? 0));

  main.innerHTML = `
    <header class="page-head">
      <p class="eyebrow">September through November 2026</p>
      <h1>How the quarter went</h1>
      <p class="lede">Three months of spending side by side, the shape of each category, and what moved the most between September and November.</p>
    </header>

    <section class="panel" aria-label="Month over month spending">
      <h2>Total spending, month over month</h2>
      ${barChart(chartData, { width: 640, height: 260 })}
    </section>

    <div class="two-col">
      <section class="panel" aria-label="Category breakdown">
        <h2>November by category</h2>
        <table class="ledger">
          <thead><tr><th>Category</th><th class="r">Spent</th><th>Share</th></tr></thead>
          <tbody>
            ${categories.map(c => `
              <tr>
                <td><span class="dot" style="background:${categoryColors[c]}"></span>${c}</td>
                <td class="r">${usd(nov[c] ?? 0)}</td>
                <td><span class="mini-bar"><span style="width:${Math.round(((nov[c] ?? 0) / maxCat) * 100)}%;background:${categoryColors[c]}"></span></span></td>
              </tr>`).join('')}
          </tbody>
        </table>
      </section>

      <section class="panel" aria-label="Biggest changes">
        <h2>Biggest changes since September</h2>
        <ul class="tx-list">
          ${notable.map(c => `
            <li>
              <span class="tx-payee">${c.cat}</span>
              <span class="tx-note">${usd(c.from)} &rarr; ${usd(c.to)}</span>
              <span class="tx-amt ${c.delta > 0 ? 'red' : 'green'}">${c.delta > 0 ? '+' : ''}${usd(c.delta)}</span>
            </li>`).join('')}
        </ul>
        <p class="muted note-block">Groceries crept up with holiday baking and guests; dining cooled after Morgan's October birthday; the kids category took on birthday gifts ahead of December. The savings envelope held steady at $1,200 a month — the quiet win worth keeping.</p>
      </section>
    </div>`;
}
