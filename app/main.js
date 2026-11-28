// Maple Row Ledger: a household budget site on hash routes. This file is the
// router and nothing else: it maps the current hash to a view module, keeps the
// nav highlight in step, and re-renders when the store reports a change.
//
//   #/               dashboard
//   #/transactions   full ledger with filters and an add form
//   #/budget         envelope budgets per category
//   #/goals          savings goals with contributions
//   #/bills          recurring monthly bills
//   #/reports        month-over-month charts
//
// window.__shotReady flips true once the page is painted, for screenshots.

import { renderDashboard } from './views/dashboard.js';
import { renderTransactions } from './views/transactions.js';
import { renderBudget } from './views/budget.js';
import { renderGoals } from './views/goals.js';
import { renderBills } from './views/bills.js';
import { renderReports } from './views/reports.js';
import { subscribe } from './lib/store.js';

const routes = {
  '/': { title: 'Dashboard', render: renderDashboard },
  '/transactions': { title: 'Transactions', render: renderTransactions },
  '/budget': { title: 'Budget', render: renderBudget },
  '/goals': { title: 'Goals', render: renderGoals },
  '/bills': { title: 'Bills', render: renderBills },
  '/reports': { title: 'Reports', render: renderReports },
};

export function currentPath() {
  const h = location.hash.replace(/^#/, '') || '/';
  return routes[h] ? h : '/';
}

export function navigate(path) {
  if (location.hash.replace(/^#/, '') === path) render();
  else location.hash = path;
}

function highlight(path) {
  for (const a of document.querySelectorAll('nav a[data-route]')) {
    a.classList.toggle('active', a.dataset.route === path);
  }
}

export function render() {
  const path = currentPath();
  const route = routes[path];
  highlight(path);
  document.title = `${route.title} — Maple Row Ledger`;
  const main = document.getElementById('app');
  main.innerHTML = '';
  route.render(main);
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function start() {
  window.addEventListener('hashchange', render);
  let pending = false;
  subscribe(() => {
    if (pending) return;
    pending = true;
    queueMicrotask(() => { pending = false; render(); });
  });
  render();
}

start();
