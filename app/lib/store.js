// In-memory store: the one mutable copy of the ledger, goals and bill states.
// Pages read from here and call these mutators; the UI re-renders on change.

import { transactions, bills, goals, family, months, monthLabels } from '../data.js';

const listeners = [];

export const store = {
  family,
  months,
  monthLabels,
  transactions: [...transactions],
  bills: bills.map(b => ({ ...b })),
  goals: goals.map(g => ({ ...g })),
  nextTx: 1,
};

export function subscribe(fn) { listeners.push(fn); }

export function notify() { for (const fn of listeners) fn(); }

export function addTransaction({ month, day, payee, category, amount, note }) {
  store.transactions.push({
    id: `add-${store.nextTx++}`,
    month, day: Number(day), payee, category,
    amount: Math.round(Number(amount) * 100) / 100, note,
  });
  notify();
}

export function toggleBill(id) {
  const b = store.bills.find(x => x.id === id);
  if (b) { b.paid = !b.paid; notify(); }
}

export function contributeToGoal(id, amount) {
  const g = store.goals.find(x => x.id === id);
  const n = Number(amount);
  if (g && n > 0) { g.saved = Math.round((g.saved + n) * 100) / 100; notify(); }
}

// Filter helper for the transactions page.
export function filterTransactions({ month = 'all', category = 'all', query = '' } = {}) {
  const q = query.trim().toLowerCase();
  return store.transactions
    .filter(t => month === 'all' || t.month === month)
    .filter(t => category === 'all' || t.category === category)
    .filter(t => !q || t.payee.toLowerCase().includes(q) || (t.note || '').toLowerCase().includes(q))
    .slice()
    .sort((a, b) => (a.month < b.month ? 1 : a.month > b.month ? -1 : b.day - a.day));
}
