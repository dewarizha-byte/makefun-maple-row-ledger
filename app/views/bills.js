// Bills page: the recurring monthly calendar with paid/due toggles and a
// running monthly total that answers back as bills get checked off.

import { store } from '../lib/store.js';
import { toggleBill } from '../lib/store.js';
import { usd } from '../lib/format.js';

export function renderBills(main) {
  main.innerHTML = `
    <header class="page-head">
      <p class="eyebrow">Every month, the same knocking</p>
      <h1>The bill calendar — November 2026</h1>
      <p class="lede">Ten bills land on the doorstep each month. Tap "Mark paid" when the check clears and the month's total answers back below.</p>
    </header>

    <section class="stat-row" aria-label="Bill totals">
      <article class="stat"><h2>All bills this month</h2><p class="stat-num" id="bill-total"></p></article>
      <article class="stat"><h2>Paid so far</h2><p class="stat-num green" id="bill-paid"></p></article>
      <article class="stat"><h2>Still owed</h2><p class="stat-num" id="bill-due"></p></article>
    </section>

    <section class="panel" aria-label="Bill list">
      <ul class="bill-list" id="bill-list"></ul>
    </section>`;

  const list = main.querySelector('#bill-list');

  function paint() {
    const sorted = store.bills.slice().sort((a, b) => a.day - b.day);
    const total = sorted.reduce((s, b) => s + b.amount, 0);
    const paid = sorted.filter(b => b.paid).reduce((s, b) => s + b.amount, 0);
    main.querySelector('#bill-total').textContent = usd(total);
    main.querySelector('#bill-paid').textContent = usd(paid);
    main.querySelector('#bill-due').textContent = usd(total - paid);

    list.innerHTML = sorted.map(b => `
      <li class="bill ${b.paid ? 'paid' : ''}" data-id="${b.id}">
        <span class="bill-day">Nov ${b.day}</span>
        <span class="bill-name">${b.name}<small>${b.category}</small></span>
        <span class="bill-amt ${b.paid ? 'muted' : ''}">${usd(b.amount)}</span>
        <span class="bill-status ${b.paid ? 'paid-tag' : 'due-tag'}">${b.paid ? 'Paid' : 'Due'}</span>
        <button class="btn small ${b.paid ? 'btn-quiet' : ''}" type="button">${b.paid ? 'Mark due' : 'Mark paid'}</button>
      </li>`).join('');

    for (const li of list.querySelectorAll('.bill')) {
      li.querySelector('button').addEventListener('click', () => toggleBill(li.dataset.id));
    }
  }

  paint();
}
