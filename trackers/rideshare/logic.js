// Rideshare income — what you actually earn per hour after the car's costs.
export const round2 = (n) => Math.round((Number(n) || 0) * 100) / 100;

export function shiftNet(row) {
  const gross = Number(row.gross) || 0;
  const tips = Number(row.tips) || 0;
  const fuel = Number(row.fuel) || 0;
  const hours = Number(row.hours) || 0;
  const net = round2(gross + tips - fuel);
  return {
    gross: round2(gross), tips: round2(tips), fuel: round2(fuel),
    net,
    hours: round2(hours),
    perHour: hours > 0 ? round2(net / hours) : null,
  };
}

export function totalsByCurrency(rows) {
  const out = {};
  for (const r of rows) {
    const c = r.currency || 'EGP';
    const s = shiftNet(r);
    out[c] = out[c] || { net: 0, hours: 0, shifts: 0, fuel: 0 };
    out[c].net = round2(out[c].net + s.net);
    out[c].hours = round2(out[c].hours + s.hours);
    out[c].fuel = round2(out[c].fuel + s.fuel);
    out[c].shifts += 1;
  }
  for (const c of Object.keys(out)) {
    out[c].perHour = out[c].hours > 0 ? round2(out[c].net / out[c].hours) : null;
  }
  return out;
}

export function byPlatform(rows) {
  const out = {};
  for (const r of rows) {
    const k = (r.platform || '').trim() || '—';
    const s = shiftNet(r);
    out[k] = out[k] || { net: 0, hours: 0 };
    out[k].net = round2(out[k].net + s.net);
    out[k].hours = round2(out[k].hours + s.hours);
  }
  return out;
}
