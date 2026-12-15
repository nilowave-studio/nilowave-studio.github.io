// Nilowave trackers — rate and quote arithmetic.
// The member starts from the money they need and works backwards to a price.
// Pure functions: the same answer offline and after a sync.

export const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

// What one billable hour has to earn so the month lands on the target after tax.
// hours = billable hours the member can actually sell in a month, not hours worked.
export function hourlyFromTarget({ target = 0, hours = 0, taxPct = 0 } = {}) {
  const h = Number(hours) || 0;
  if (h <= 0) return 0;
  const gross = Number(target) / (1 - (Number(taxPct) || 0) / 100);
  return round2(gross / h);
}

// What the member actually keeps from a quote.
export function quoteNet({ amount = 0, feePct = 0, taxPct = 0, fx = 0 } = {}) {
  const a = Number(amount) || 0;
  const fee = a * ((Number(feePct) || 0) / 100);
  const tax = a * ((Number(taxPct) || 0) / 100);
  return {
    gross: round2(a),
    fee: round2(fee),
    tax: round2(tax),
    fx: round2(fx),
    net: round2(a - fee - tax + (Number(fx) || 0)),
  };
}

// What the client pays when the tax is added on top instead of absorbed.
export function quoteGrossUp({ amount = 0, taxPct = 0 } = {}) {
  const a = Number(amount) || 0;
  return round2(a * (1 + (Number(taxPct) || 0) / 100));
}

// Money already won, per currency. Never adds currencies together.
export function wonByCurrency(quotes) {
  const out = {};
  for (const q of quotes) {
    if (q.status !== 'accepted') continue;
    const c = q.currency || 'EGP';
    const n = quoteNet(q);
    if (!out[c]) out[c] = { gross: 0, net: 0, count: 0 };
    out[c].gross = round2(out[c].gross + n.gross);
    out[c].net = round2(out[c].net + n.net);
    out[c].count += 1;
  }
  return out;
}

// How many quotes it takes to reach the month's target, at the current win rate.
export function pipelineToTarget({ target = 0, acceptedNet = 0, winRate = 1, averageQuote = 0 } = {}) {
  const left = Math.max(0, Number(target) - Number(acceptedNet));
  const avg = Number(averageQuote) || 0;
  const rate = Math.min(1, Math.max(0.01, Number(winRate) || 1));
  if (avg <= 0) return { left: round2(left), quotes: null };
  return { left: round2(left), quotes: Math.ceil(left / (avg * rate)) };
}
