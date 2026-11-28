// Budget page: envelope cards per category with spent/limit progress bars,
// over-budget shown in red, plus a plan-versus-actual summary.

import { budgets, monthLabels, spentByCategory, monthTotalBudget, months, family, categoryColors } from '../data.js';
import { usd, pct } from '../lib/format.js';

export function renderBudget(main) {
  let month = family.currentMonth;

  main.innerHTML = `
    <header class="page-head">
      <p class="eyebrow">Envelope budgeting</p>
      <h1>The month, set aside in envelopes</h1>
      <p class="lede">Each category holds its own allowance. When the bar runs past the green line, the envelope is over — and the red shows it.</p>
    </header>

    <div class="filters top-gap">
      <label>Choose a month
        <select id="b-month">${months.map(m => `<option value="${m}" ${m === month ? 'selected' : ''}>${monthLabels[m]}</option>`).join('')}</select>
      </label>
    </div>

    <section class="stat-row" aria-label="Plan versus actual">
      <article class="stat"><h2>Planned</h2><p class="stat-num" id="b-plan"></p></article>
      <article class="stat"><h2>Actual spend</h2><p class="stat-num" id="b-actual"></p></article>
      <article class="stat"><h2>Left over</h2><p class="stat-num" id="b-left"></p></article>
    </section>

    <section class="envelope-grid" id="envelopes" aria-label="Category envelopes"></section>`;

  const envBox = main.querySelector('#envelopes');

  function paint() {
    const limits = budgets[month];
    const sums = spentByCategory(month);
    const plan = monthTotalBudget(month);
    const actual = Object.values(sums).reduce((s, v) => s + v, 0);

    main.querySelector('#b-plan').textContent = usd(plan);
    main.querySelector('#b-actual').textContent = usd(actual);
    const left = plan - actual;
    main.querySelector('#b-left').textContent = usd(left);
    main.querySelector('#b-left').classList.toggle('red', left < 0);
    main.querySelector('#b-left').classList.toggle('green', left >= 0);

    envBox.innerHTML = Object.entries(limits).map(([cat, limit]) => {
      const spent = sums[cat] ?? 0;
      const p = pct(spent, limit);
      const over = spent > limit;
      const color = categoryColors[cat] ?? '#5d7a5e';
      return `
        <article class="envelope ${over ? 'over' : ''}">
          <div class="env-head">
            <h3><span class="dot" style="background:${color}"></span>${cat}</h3>
            <p class="env-amt ${over ? 'red' : ''}">${usd(spent)} <small>/ ${usd(limit)}</small></p>
          </div>
          <div class="bar" role="img" aria-label="${cat}: ${p}% of envelope used">
            <div class="bar-fill ${over ? 'bar-over' : ''}" style="width:${Math.min(p, 100)}%;background:${over ? '#a33c2f' : color}"></div>
            ${p < 100 ? `<div class="bar-mark" style="left:100%"></div>` : ''}
          </div>
          <p class="env-note">${over ? `Over by ${usd(spent - limit)}` : `${usd(limit - spent)} left · ${p}% used`}</p>
        </article>`;
    }).join('');
  }

  main.querySelector('#b-month').addEventListener('change', e => { month = e.target.value; paint(); });
  paint();
}
