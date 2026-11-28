// Money formatting helpers. Everything the site shows as a number comes
// through here so dollar figures read the same on every page.

export function usd(n, cents = true) {
  const sign = n < 0 ? '-' : '';
  const abs = Math.abs(n);
  const s = abs.toLocaleString('en-US', { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: cents ? 2 : 0 });
  return `${sign}$${s}`;
}

export function pct(part, whole) {
  if (whole <= 0) return 0;
  return Math.round((part / whole) * 100);
}

export function dayLabel(month, day) {
  return day.toString().padStart(2, '0');
}

export function fullDate(month, day) {
  const [y, m] = month.split('-').map(Number);
  const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${names[m - 1]} ${day}, ${y}`;
}

export function shortMonth(month) {
  const [, m] = month.split('-').map(Number);
  return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1];
}
