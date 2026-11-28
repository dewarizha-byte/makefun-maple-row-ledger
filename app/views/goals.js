// Goals page: savings goals with progress rings and a working
// add-contribution control per goal.

import { store, contributeToGoal } from '../lib/store.js';
import { usd, pct } from '../lib/format.js';
import { ringChart } from '../lib/charts.js';

export function renderGoals(main) {
  main.innerHTML = `
    <header class="page-head">
      <p class="eyebrow">Saving on purpose</p>
      <h1>What the family is saving toward</h1>
      <p class="lede">Three jars on the shelf: a cushion for bad weeks, a summer by the lake, and a washer that stays still while it spins. $1,200 lands in them every month.</p>
    </header>
    <section class="goal-grid" id="goal-grid" aria-label="Savings goals"></section>`;

  const grid = main.querySelector('#goal-grid');

  function paint() {
    grid.innerHTML = store.goals.map(g => {
      const p = pct(g.saved, g.target);
      const remaining = Math.max(0, g.target - g.saved);
      const monthsLeft = Math.ceil(remaining / g.monthly);
      return `
        <article class="goal" data-id="${g.id}">
          <div class="goal-top">
            ${ringChart(p, '#2f5233')}
            <div>
              <h3>${g.name}</h3>
              <p class="goal-note">${g.note}</p>
            </div>
          </div>
          <div class="goal-figures">
            <p><strong>${usd(g.saved)}</strong> saved of <strong>${usd(g.target)}</strong></p>
            <p class="muted">${usd(remaining)} to go · ${usd(g.monthly)} set aside monthly · about ${monthsLeft} more month${monthsLeft === 1 ? '' : 's'} at this pace</p>
          </div>
          <form class="contrib">
            <label class="grow">Add a contribution ($)
              <input type="number" step="0.01" min="0.01" placeholder="0.00" required>
            </label>
            <button type="submit" class="btn">Put it in the jar</button>
          </form>
          <p class="feedback done-msg" role="status"></p>
        </article>`;
    }).join('');

    for (const card of grid.querySelectorAll('.goal')) {
      card.querySelector('.contrib').addEventListener('submit', e => {
        e.preventDefault();
        const input = e.target.querySelector('input');
        const amount = Number(input.value);
        if (!(amount > 0)) return;
        const goal = store.goals.find(x => x.id === card.dataset.id);
        contributeToGoal(goal.id, amount);
        card.querySelector('.done-msg').textContent =
          `Added ${usd(amount)} to ${goal.name.toLowerCase()} — now ${usd(goal.saved)} of ${usd(goal.target)} (${pct(goal.saved, goal.target)}%).`;
        input.value = '';
      });
    }
  }

  paint();
}
