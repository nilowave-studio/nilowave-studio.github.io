// Nilowave trackers — invoice tracker arithmetic.
// Pure functions so the numbers can be tested without a browser, and so the same
// answers are produced offline and after a sync.

const DAY = 86400000;

export function daysBetween(a, b) {
  if (!a || !b) return null;
  const d = (Date.parse(b) - Date.parse(a)) / DAY;
  return Number.isFinite(d) ? Math.floor(d) : null;
}

// One invoice row. `paid` is the sum already received, `fx` is what the exchange
// rate cost or gained on this invoice (member's own number, not ours to guess).
export function invoiceStatus(row, today = new Date().toISOString().slice(0, 10)) {
  const total = Number(row.amount) || 0;
  const paid = Number(row.paid) || 0;
  const outstanding = Math.max(0, round2(total - paid));
  const due = row.due || null;
  const late = due ? daysBetween(due, today) : null;
  let state;
  if (outstanding === 0) state = 'paid';
  else if (paid > 0) state = 'partial';
  else if (late !== null && late > 0) state = 'late';
  else state = 'open';
  return {
    total: round2(total),
    paid: round2(paid),
    outstanding,
    lateDays: late !== null && late > 0 ? late : 0,
    state,
  };
}

// What the member is owed, grouped by currency. Never mixes currencies.
export function owedByCurrency(rows, today) {
  const out = {};
  for (const r of rows) {
    const c = r.currency || 'EGP';
    const s = invoiceStatus(r, today);
    if (!out[c]) out[c] = { outstanding: 0, late: 0, count: 0, lateCount: 0, paid: 0 };
    out[c].outstanding = round2(out[c].outstanding + s.outstanding);
    out[c].paid = round2(out[c].paid + s.paid);
    if (s.outstanding > 0) out[c].count += 1;
    if (s.lateDays > 0 && s.outstanding > 0) {
      out[c].late += s.outstanding;
      out[c].lateCount += 1;
    }
  }
  return out;
}

// Oldest first: the order a member should chase them in.
export function chaseOrder(rows, today) {
  return rows
    .map((r) => ({ row: r, s: invoiceStatus(r, today) }))
    .filter((x) => x.s.outstanding > 0)
    .sort((a, b) => {
      if (b.s.lateDays !== a.s.lateDays) return b.s.lateDays - a.s.lateDays;
      return String(a.row.due || '').localeCompare(String(b.row.due || ''));
    });
}

// Net after the exchange rate the member recorded on the invoice.
export function netOfFx(row) {
  const total = Number(row.amount) || 0;
  const fx = Number(row.fx) || 0;
  return round2(total + fx);
}

export function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}
