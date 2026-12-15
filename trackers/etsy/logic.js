// Etsy profit — real profit per order, after fees and shipping.
export const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

export function orderNet(row) {
  const gross = Number(row.gross) || 0;
  const fees = Number(row.fees) || 0;
  const shipping = Number(row.shipping) || 0;
  return { gross: round2(gross), fees: round2(fees), shipping: round2(shipping), net: round2(gross - fees - shipping) };
}

export function profitByCurrency(rows) {
  const out = {};
  for (const r of rows) {
    const c = r.currency || 'EGP';
    const n = orderNet(r);
    out[c] = out[c] || { gross: 0, net: 0, count: 0, fees: 0 };
    out[c].gross = round2(out[c].gross + n.gross);
    out[c].net = round2(out[c].net + n.net);
    out[c].fees = round2(out[c].fees + n.fees);
    out[c].count += 1;
  }
  return out;
}

// Margin as a whole number percentage; null when there is nothing to divide by.
export function margin(gross, net) {
  if (!gross) return null;
  return Math.round((net / gross) * 100);
}

export function byProduct(rows) {
  const out = {};
  for (const r of rows) {
    const k = (r.product || '').trim() || '—';
    const c = r.currency || 'EGP';
    out[c] = out[c] || {};
    out[c][k] = round2((out[c][k] || 0) + orderNet(r).net);
  }
  return out;
}
