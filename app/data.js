// The Hartley family ledger: all figures the site shows come from this file.
// Two salaries (Dana $4,850/mo, Morgan $3,200/mo), a mortgage, three months of
// real-feeling transactions (Sep / Oct / Nov 2026), budgets, goals and bills.
// Every page sums from here, so the numbers stay in step across the site.

export const family = {
  name: 'The Hartley Family',
  members: 'Dana, Morgan, Ivy (10) and Theo (7)',
  home: 'Maple Row, Cedar Falls',
  currentMonth: '2026-11',
};

// Monthly income as recorded in the ledger (payrolls + side income).
export const income = {
  '2026-09': { danaSalary: 4850, morganSalary: 3200, sideIncome: 180 },
  '2026-10': { danaSalary: 4850, morganSalary: 3200, sideIncome: 240 },
  '2026-11': { danaSalary: 4850, morganSalary: 3200, sideIncome: 210 },
};

// Monthly plan per category. Spent figures are computed from transactions.
export const budgets = {
  '2026-09': { Housing: 2440, Utilities: 400, Groceries: 650, Dining: 200, Transportation: 340, Insurance: 118, Kids: 185, Health: 60, Fun: 120, Savings: 1200 },
  '2026-10': { Housing: 2440, Utilities: 400, Groceries: 650, Dining: 200, Transportation: 340, Insurance: 118, Kids: 185, Health: 60, Fun: 120, Savings: 1200 },
  '2026-11': { Housing: 2440, Utilities: 400, Groceries: 650, Dining: 200, Transportation: 340, Insurance: 118, Kids: 185, Health: 60, Fun: 120, Savings: 1200 },
};

export const categories = Object.keys(budgets['2026-11']);

export const categoryColors = {
  Housing: '#315c43', Utilities: '#5d7a5e', Groceries: '#7a9a62', Dining: '#b0543f',
  Transportation: '#8a6d3b', Insurance: '#54626f', Kids: '#a87b3f', Health: '#4e7d7b',
  Fun: '#9c5f7e', Savings: '#2f5233',
};

// Recurring bills: day of month they land, whether November's is paid.
export const bills = [
  { id: 'mortgage', name: 'Mortgage — First Cedar Bank', amount: 1875, day: 1, category: 'Housing', paid: true },
  { id: 'electric', name: 'Electric — Cedar Falls Power', amount: 158, day: 6, category: 'Utilities', paid: true },
  { id: 'water', name: 'Water & Sewer — City of Cedar Falls', amount: 48, day: 8, category: 'Utilities', paid: true },
  { id: 'internet', name: 'Internet — PrairieLink Fiber', amount: 65, day: 10, category: 'Utilities', paid: true },
  { id: 'phones', name: 'Phone plans — Hartley mobile bundle', amount: 92, day: 12, category: 'Utilities', paid: true },
  { id: 'carins', name: 'Car insurance — Rockridge Mutual', amount: 118, day: 15, category: 'Insurance', paid: true },
  { id: 'swim', name: 'Swim lessons — Cedar Rec Center', amount: 85, day: 18, category: 'Kids', paid: false },
  { id: 'music', name: 'Theo piano lessons', amount: 95, day: 20, category: 'Kids', paid: false },
  { id: 'gym', name: 'Gym membership — Riverside Fitness', amount: 38, day: 22, category: 'Health', paid: false },
  { id: 'stream', name: 'Streaming bundle — films & music', amount: 27, day: 24, category: 'Fun', paid: false },
];

// Savings goals the ledger feeds every month.
export const goals = [
  { id: 'emergency', name: 'Emergency fund', note: 'Six months of essentials on hand before anything else.', target: 15000, saved: 9420, monthly: 800 },
  { id: 'vacation', name: 'Lake Michigan summer trip', note: 'Cabin week in July — ferry, cabin, and a day of dunes.', target: 3200, saved: 1850, monthly: 280 },
  { id: 'appliance', name: 'New washer & dryer', note: 'The old pair is 11 years old and dancing during spin cycles.', target: 2200, saved: 640, monthly: 120 },
];

const T = (id, month, day, payee, category, amount, note = '') =>
  ({ id, month, day, payee, category, amount, note });

// Full ledger: Sep, Oct, Nov 2026. Category totals per month feed the budget
// page, so every entry matters. Income rows carry category 'Income'.
export const transactions = [
  // ---- September 2026 ----
  T('t0901', '2026-09', 1, 'First Cedar Bank', 'Housing', 1875, 'Mortgage payment'),
  T('t0902', '2026-09', 2, 'Cedar Falls Power', 'Utilities', 142, 'Electric bill'),
  T('t0903', '2026-09', 3, 'Sawmill Market', 'Groceries', 134.72, 'Weekly shop'),
  T('t0904', '2026-09', 4, 'Dana payroll', 'Income', 4850, 'September salary'),
  T('t0905', '2026-09', 4, 'Morgan payroll', 'Income', 3200, 'September salary'),
  T('t0906', '2026-09', 5, 'Hobbyhorse Coffee', 'Dining', 18.5, 'Saturday morning'),
  T('t0907', '2026-09', 6, 'Cedar Auto Care', 'Transportation', 62, 'Oil change and rotation'),
  T('t0908', '2026-09', 7, 'Sawmill Market', 'Groceries', 121.35, 'Weekly shop'),
  T('t0909', '2026-09', 8, 'City of Cedar Falls', 'Utilities', 48, 'Water and sewer'),
  T('t0910', '2026-09', 9, 'Rockridge Mutual', 'Insurance', 118, 'Car insurance'),
  T('t0911', '2026-09', 10, 'PrairieLink Fiber', 'Utilities', 65, 'Internet'),
  T('t0912', '2026-09', 11, 'Trattoria Rossi', 'Dining', 58.4, 'Anniversary dinner'),
  T('t0913', '2026-09', 12, 'Hartley mobile bundle', 'Utilities', 92, 'Phone plans'),
  T('t0914', '2026-09', 13, 'Sawmill Market', 'Groceries', 128.9, 'Weekly shop'),
  T('t0915', '2026-09', 14, 'Cedar Rec Center', 'Kids', 85, 'Swim lessons, September'),
  T('t0916', '2026-09', 15, 'Ivy book fair', 'Kids', 24.5, 'Two chapter books'),
  T('t0917', '2026-09', 16, 'Corner Pharmacy', 'Health', 21.75, 'Cold medicine'),
  T('t0918', '2026-09', 17, 'Fill-N-Go Gas', 'Transportation', 51.2, 'Sedan'),
  T('t0919', '2026-09', 18, 'Sawmill Market', 'Groceries', 112.44, 'Weekly shop'),
  T('t0920', '2026-09', 19, 'Riverside Cinema', 'Fun', 34, 'Family movie night'),
  T('t0920b', '2026-09', 19, 'Riverside Cinema', 'Fun', 12.5, 'Popcorn and snacks'),
  T('t0921', '2026-09', 20, 'Dana illustration gig', 'Income', 180, 'Side income'),
  T('t0922', '2026-09', 21, 'Sawmill Market', 'Groceries', 118.02, 'Weekly shop'),
  T('t0923', '2026-09', 22, 'Fill-N-Go Gas', 'Transportation', 48.6, 'SUV'),
  T('t0924', '2026-09', 23, 'Noodle Bar 66', 'Dining', 42.8, 'Friday takeout'),
  T('t0925', '2026-09', 24, 'Theo piano lessons', 'Kids', 95, 'October block paid early'),
  T('t0926', '2026-09', 25, 'Sawmill Market', 'Groceries', 104.87, 'Weekly shop'),
  T('t0927', '2026-09', 26, 'Savings transfer', 'Savings', 1200, 'Automatic to goals'),
  T('t0928', '2026-09', 27, 'Grove Bakehouse', 'Dining', 16.9, 'Saturday pastries'),
  T('t0929', '2026-09', 28, 'Riverside Fitness', 'Health', 38, 'Gym membership'),
  T('t0930', '2026-09', 30, 'Streaming bundle', 'Fun', 27, 'Films and music'),

  // ---- October 2026 ----
  T('t1001', '2026-10', 1, 'First Cedar Bank', 'Housing', 1875, 'Mortgage payment'),
  T('t1002', '2026-10', 2, 'Cedar Falls Power', 'Utilities', 149, 'Electric bill'),
  T('t1003', '2026-10', 3, 'Sawmill Market', 'Groceries', 129.6, 'Weekly shop'),
  T('t1004', '2026-10', 4, 'Dana payroll', 'Income', 4850, 'October salary'),
  T('t1005', '2026-10', 4, 'Morgan payroll', 'Income', 3200, 'October salary'),
  T('t1006', '2026-10', 5, 'Pumpkin Patch Lane', 'Kids', 22, 'Orchard trip and cider'),
  T('t1007', '2026-10', 6, 'Fill-N-Go Gas', 'Transportation', 55.4, 'Sedan'),
  T('t1008', '2026-10', 7, 'Hobbyhorse Coffee', 'Dining', 15.75, 'Sunday papers and lattes'),
  T('t1009', '2026-10', 8, 'City of Cedar Falls', 'Utilities', 48, 'Water and sewer'),
  T('t1010', '2026-10', 9, 'Rockridge Mutual', 'Insurance', 118, 'Car insurance'),
  T('t1011', '2026-10', 10, 'PrairieLink Fiber', 'Utilities', 65, 'Internet'),
  T('t1012', '2026-10', 11, 'Sawmill Market', 'Groceries', 142.18, 'Weekly shop'),
  T('t1013', '2026-10', 12, 'Hartley mobile bundle', 'Utilities', 92, 'Phone plans'),
  T('t1014', '2026-10', 13, 'Birchwood Grill', 'Dining', 63.25, 'Morgan birthday dinner'),
  T('t1015', '2026-10', 14, 'Cedar Rec Center', 'Kids', 85, 'Swim lessons, October'),
  T('t1016', '2026-10', 15, 'Sawmill Market', 'Groceries', 119.33, 'Weekly shop'),
  T('t1017', '2026-10', 16, 'Corner Pharmacy', 'Health', 34.4, 'Ivy inhaler refill'),
  T('t1018', '2026-10', 17, 'Hardware Depot', 'Housing', 87.6, 'Gutter repair kit and filter'),
  T('t1019', '2026-10', 18, 'Fill-N-Go Gas', 'Transportation', 49.8, 'SUV'),
  T('t1020', '2026-10', 19, 'Sawmill Market', 'Groceries', 108.51, 'Weekly shop'),
  T('t1021', '2026-10', 20, 'Dana illustration gig', 'Income', 240, 'Side income'),
  T('t1022', '2026-10', 21, 'Noodle Bar 66', 'Dining', 38.6, 'Takeout night'),
  T('t1023', '2026-10', 22, 'Theo piano lessons', 'Kids', 95, 'November block paid early'),
  T('t1024', '2026-10', 23, 'Sawmill Market', 'Groceries', 125.77, 'Weekly shop'),
  T('t1025', '2026-10', 24, 'Riverside Cinema', 'Fun', 28, 'Ivy and Theo matinee'),
  T('t1026', '2026-10', 25, 'Savings transfer', 'Savings', 1200, 'Automatic to goals'),
  T('t1027', '2026-10', 26, 'Grove Bakehouse', 'Dining', 14.2, 'Cinnamon loaf'),
  T('t1028', '2026-10', 27, 'Riverside Fitness', 'Health', 38, 'Gym membership'),
  T('t1029', '2026-10', 28, 'Streaming bundle', 'Fun', 27, 'Films and music'),
  T('t1030', '2026-10', 30, 'Thrift Barn', 'Kids', 31.5, 'Winter coats for both kids'),

  // ---- November 2026 ----
  T('t1101', '2026-11', 1, 'First Cedar Bank', 'Housing', 1875, 'Mortgage payment'),
  T('t1102', '2026-11', 2, 'Cedar Falls Power', 'Utilities', 158, 'Electric bill'),
  T('t1103', '2026-11', 3, 'Sawmill Market', 'Groceries', 132.85, 'Weekly shop'),
  T('t1104', '2026-11', 4, 'Dana payroll', 'Income', 4850, 'November salary'),
  T('t1105', '2026-11', 4, 'Morgan payroll', 'Income', 3200, 'November salary'),
  T('t1106', '2026-11', 5, 'Fill-N-Go Gas', 'Transportation', 52.7, 'Sedan'),
  T('t1107', '2026-11', 6, 'Hobbyhorse Coffee', 'Dining', 17.25, 'Saturday morning'),
  T('t1108', '2026-11', 7, 'Sawmill Market', 'Groceries', 138.4, 'Weekly shop'),
  T('t1109', '2026-11', 8, 'City of Cedar Falls', 'Utilities', 48, 'Water and sewer'),
  T('t1110', '2026-11', 9, 'Rockridge Mutual', 'Insurance', 118, 'Car insurance'),
  T('t1111', '2026-11', 10, 'PrairieLink Fiber', 'Utilities', 65, 'Internet'),
  T('t1112', '2026-11', 11, 'Trattoria Rossi', 'Dining', 71.9, 'Dana parents visit dinner'),
  T('t1113', '2026-11', 12, 'Hartley mobile bundle', 'Utilities', 92, 'Phone plans'),
  T('t1114', '2026-11', 13, 'Sawmill Market', 'Groceries', 121.62, 'Weekly shop'),
  T('t1115', '2026-11', 14, 'Cedar Rec Center', 'Kids', 85, 'Swim lessons, November'),
  T('t1116', '2026-11', 15, 'Corner Pharmacy', 'Health', 27.3, 'Refill, Morgan'),
  T('t1117', '2026-11', 16, 'Fill-N-Go Gas', 'Transportation', 47.9, 'SUV'),
  T('t1118', '2026-11', 17, 'Sawmill Market', 'Groceries', 116.9, 'Weekly shop'),
  T('t1119', '2026-11', 18, 'Grange Hall Pottery', 'Fun', 45, 'Family pottery afternoon'),
  T('t1120', '2026-11', 19, 'Noodle Bar 66', 'Dining', 44.35, 'Friday takeout'),
  T('t1121', '2026-11', 20, 'Dana illustration gig', 'Income', 210, 'Side income'),
  T('t1122', '2026-11', 21, 'Sawmill Market', 'Groceries', 109.48, 'Weekly shop'),
  T('t1123', '2026-11', 22, 'Thrift Barn', 'Kids', 18.75, 'Ivy art supplies'),
  T('t1124', '2026-11', 23, 'Sawmill Market', 'Groceries', 101.35, 'Weekly shop'),
  T('t1125', '2026-11', 24, 'Savings transfer', 'Savings', 1200, 'Automatic to goals'),
  T('t1126', '2026-11', 25, 'Grove Bakehouse', 'Dining', 15.6, 'Thanksgiving rolls order'),
  T('t1127', '2026-11', 26, 'Riverside Fitness', 'Health', 38, 'Gym membership'),
  T('t1128', '2026-11', 26, 'Streaming bundle', 'Fun', 27, 'Films and music'),
  T('t1129', '2026-11', 27, 'Main Street Toys', 'Kids', 62.4, 'Early birthday gifts'),
  T('t1130', '2026-11', 28, 'Fill-N-Go Gas', 'Transportation', 44.2, 'Holiday drive prep'),
];

export const monthLabels = { '2026-09': 'September 2026', '2026-10': 'October 2026', '2026-11': 'November 2026' };
export const months = ['2026-09', '2026-10', '2026-11'];

export function spentByCategory(month) {
  const sums = {};
  for (const t of transactions) {
    if (t.month !== month || t.category === 'Income') continue;
    sums[t.category] = round2((sums[t.category] ?? 0) + t.amount);
  }
  return sums;
}

export function monthSpend(month) {
  return round2(transactions.filter(t => t.month === month && t.category !== 'Income')
    .reduce((s, t) => s + t.amount, 0));
}

export function monthIncome(month) {
  return round2(transactions.filter(t => t.month === month && t.category === 'Income')
    .reduce((s, t) => s + t.amount, 0));
}

export function monthTotalBudget(month) {
  return round2(Object.values(budgets[month]).reduce((s, v) => s + v, 0));
}

export const startingBalance = 8632.4; // household checking + cash reserve, Sep 1

export function balanceAfter(month) {
  const idx = months.indexOf(month);
  let bal = startingBalance;
  for (let i = 0; i <= idx; i++) {
    bal += monthIncome(months[i]) - monthSpend(months[i]);
  }
  return round2(bal);
}

function round2(n) { return Math.round(n * 100) / 100; }
