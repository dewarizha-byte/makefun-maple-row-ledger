// Transactions page: the full ledger with month and category filters, a
// search box, a working add form, and a running count of what is shown.

import { categories, monthLabels, months, family } from '../data.js';
import { store, filterTransactions, addTransaction } from '../lib/store.js';
import { usd, fullDate } from '../lib/format.js';

export function renderTransactions(main) {
  const state = { month: 'all', category: 'all', query: '' };
  main.innerHTML = `
    <header class="page-head">
      <p class="eyebrow">September – November 2026</p>
      <h1>The full ledger</h1>
      <p class="lede">Every dollar the Hartleys have moved in three months. Filter it, search it, or write a new line in by hand.</p>
    </header>

    <section class="panel" aria-label="Add a transaction">
      <h2>Write in a new line</h2>
      <form id="tx-form" class="tx-form">
        <label>Date
          <select name="month">${months.map(m => `<option value="${m}" ${m === family.currentMonth ? 'selected' : ''}>${monthLabels[m]}</option>`).join('')}</select>
        </label>
        <label>Day
          <input name="day" type="number" min="1" max="31" value="28" required>
        </label>
        <label>Payee
          <input name="payee" type="text" placeholder="Who got paid?" required>
        </label>
        <label>Category
          <select name="category">${categories.map(c => `<option value="${c}">${c}</option>`).join('')}</select>
        </label>
        <label>Amount
          <input name="amount" type="number" step="0.01" min="0.01" placeholder="0.00" required>
        </label>
        <label class="grow">Note
          <input name="note" type="text" placeholder="What was it for? (optional)">
        </label>
        <button type="submit" class="btn">Add to ledger</button>
      </form>
      <p id="tx-feedback" class="feedback" role="status"></p>
    </section>

    <section class="panel" aria-label="Filters">
      <div class="filters">
        <label>Month
          <select id="f-month">
            <option value="all">All three months</option>
            ${months.map(m => `<option value="${m}">${monthLabels[m]}</option>`).join('')}
          </select>
        </label>
        <label>Category
          <select id="f-cat">
            <option value="all">Every category</option>
            ${categories.map(c => `<option value="${c}">${c}</option>`).join('')}
          </select>
        </label>
        <label class="grow">Search
          <input id="f-search" type="search" placeholder="Payee or note…">
        </label>
      </div>
    </section>

    <section class="panel" aria-label="Ledger rows">
      <h2>Ledger <span id="tx-count" class="muted"></span></h2>
      <div class="table-wrap"><table class="ledger">
        <thead><tr><th>Date</th><th>Payee</th><th>Note</th><th>Category</th><th class="r">Amount</th></tr></thead>
        <tbody id="tx-body"></tbody>
      </table></div>
    </section>`;

  const body = main.querySelector('#tx-body');
  const count = main.querySelector('#tx-count');
  const feedback = main.querySelector('#tx-feedback');

  function paint() {
    const rows = filterTransactions(state);
    count.textContent = `— ${rows.length} ${rows.length === 1 ? 'line' : 'lines'} shown`;
    body.innerHTML = rows.map(t => `
      <tr class="${t.category === 'Income' ? 'income-row' : ''}">
        <td>${fullDate(t.month, t.day)}</td>
        <td>${t.payee}</td>
        <td class="note">${t.note}</td>
        <td>${t.category}</td>
        <td class="r ${t.category === 'Income' ? 'green' : ''}">${t.category === 'Income' ? '+' : ''}${usd(t.amount)}</td>
      </tr>`).join('');
  }

  main.querySelector('#f-month').addEventListener('change', e => { state.month = e.target.value; paint(); });
  main.querySelector('#f-cat').addEventListener('change', e => { state.category = e.target.value; paint(); });
  main.querySelector('#f-search').addEventListener('input', e => { state.query = e.target.value; paint(); });

  main.querySelector('#tx-form').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target;
    const payee = f.payee.value.trim();
    const amount = Number(f.amount.value);
    if (!payee || !(amount > 0)) return;
    addTransaction({
      month: f.month.value, day: f.day.value,
      payee, category: f.category.value, amount,
      note: f.note.value.trim() || 'Written in by hand',
    });
    feedback.textContent = `Added: ${payee}, ${usd(amount)} on ${monthLabels[f.month.value]}, day ${f.day.value}. The ledger above now shows it.`;
    f.payee.value = ''; f.amount.value = ''; f.note.value = '';
  });

  paint();
}
