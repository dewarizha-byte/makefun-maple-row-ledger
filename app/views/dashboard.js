// Dashboard: welcome header, balance, income vs spend, category chart,
// recent transactions and upcoming bills — the month at a glance.

import { family, monthLabels, spentByCategory, monthIncome, monthSpend, balanceAfter, categoryColors, bills } from '../data.js';
import { store, filterTransactions } from '../lib/store.js';
import { usd } from '../lib/format.js';
import { barChart } from '../lib/charts.js';

export function renderDashboard(main) {
  const month = family.currentMonth;
  const label = monthLabels[month];
  const spent = monthSpend(month);
  const earned = monthIncome(month);
  const balance = balanceAfter(month);
  const sums = spentByCategory(month);
  const recent = filterTransactions({ month })
    .filter(t => t.category !== 'Income')
    .slice(0, 6);
  const upcoming = store.bills.filter(b => !b.paid).sort((a, b) => a.day - b.day);

  const chartData = Object.entries(sums)
    .sort((a, b) => b[1] - a[1])
    .map(([cat, val]) => ({ label: cat, value: val, color: categoryColors[cat] ?? '#5d7a5e', display: usd(val, false) }));

  main.innerHTML = `
    <header class="page-head">
      <p class="eyebrow">${label} · ${family.home}</p>
      <h1>Good evening, Hartleys.</h1>
      <p class="lede">Here is where the household stands this month — every figure below is summed straight from the ledger.</p>
    </header>

    <section class="stat-row" aria-label="Key figures">
      <article class="stat">
        <h2>Household balance</h2>
        <p class="stat-num">${usd(balance)}</p>
        <p class="stat-sub">Checking plus cash reserve, after Sep–Nov activity</p>
      </article>
      <article class="stat">
        <h2>Income this month</h2>
        <p class="stat-num green">${usd(earned)}</p>
        <p class="stat-sub">Two salaries plus $210 side income</p>
      </article>
      <article class="stat">
        <h2>Spent this month</h2>
        <p class="stat-num">${usd(spent)}</p>
        <p class="stat-sub">${usd(earned - spent)} kept back so far</p>
      </article>
    </section>

    <section class="panel" aria-label="Spending by category">
      <h2>Spending by category — ${label}</h2>
      ${barChart(chartData, { width: 640, height: 260 })}
    </section>

    <div class="two-col">
      <section class="panel" aria-label="Recent transactions">
        <h2>Recent transactions</h2>
        <ul class="tx-list">
          ${recent.map(t => `
            <li>
              <span class="tx-payee">${t.payee}</span>
              <span class="tx-note">${t.note}</span>
              <span class="tx-amt">${usd(t.amount)}</span>
            </li>`).join('')}
        </ul>
        <a class="more-link" href="#/transactions">Open the full ledger &rarr;</a>
      </section>

      <section class="panel" aria-label="Upcoming bills">
        <h2>Bills still to pay</h2>
        <ul class="tx-list">
          ${upcoming.map(b => `
            <li>
              <span class="tx-payee">${b.name}</span>
              <span class="tx-note">Due Nov ${b.day}</span>
              <span class="tx-amt">${usd(b.amount)}</span>
            </li>`).join('')}
        </ul>
        <a class="more-link" href="#/bills">Go to the bill calendar &rarr;</a>
      </section>
    </div>`;
}
