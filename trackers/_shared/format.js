// Nilowave trackers — one way to write a number, everywhere.
// The currency symbol always follows the number, in one run, in both languages.
// Inputs show separators while you are not typing in them, and plain digits while you are.

const SYMBOLS = {
  EGP: { ar: 'ج.م', en: 'EGP' },
  USD: { ar: 'US$', en: 'US$' },
  EUR: { ar: '€', en: '€' },
  GBP: { ar: '£', en: '£' },
  SAR: { ar: 'ر.س', en: 'SAR' },
  AED: { ar: 'د.إ', en: 'AED' },
  KWD: { ar: 'د.ك', en: 'KWD' },
  QAR: { ar: 'ر.ق', en: 'QAR' },
};

export function symbolFor(code, lang) {
  const c = String(code || 'EGP').toUpperCase();
  const s = SYMBOLS[c];
  if (!s) return c;
  return s[lang] || s.en;
}

// 12345.5 -> "12,345.50". Latin digits in both languages, so a column of
// numbers lines up and never mixes two numbering systems.
export function fmtNumber(n, decimals = 2) {
  const v = Number(n);
  if (!Number.isFinite(v)) return '0';
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    numberingSystem: 'latn',
  }).format(v);
}

// "12,345.50 ج.م" / "12,345.50 EGP" — symbol after the number, always.
export function fmtMoney(n, code, lang) {
  return `${fmtNumber(n)} ${symbolFor(code, lang)}`;
}

// "1 عروض" reads wrong in Arabic. One takes the singular-with-واحد form;
// every other count takes the plain plural after a Latin number.
export function countAr(n, one, many, singular) {
  const v = Number(n) || 0;
  if (v === 1) return one;
  // 11 and up take the singular noun in Arabic (31 ساعة, not 31 ساعات).
  if (v >= 11 && singular) return `${fmtNumber(v, 0)} ${singular}`;
  return `${fmtNumber(v, 0)} ${many}`;
}
export function countEn(n, one, many) {
  const v = Number(n) || 0;
  return v === 1 ? one : `${v} ${many}`;
}

export function parseNumber(str) {
  if (typeof str === 'number') return str;
  // Take the first number in the string and ignore the currency around it:
  // a symbol like "ج.م" carries its own dot, which a blanket filter would keep.
  const normalized = String(str == null ? '' : str)
    .replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  const m = normalized.match(/-?\d+(?:[.,]\d+)*/);
  if (!m) return 0;
  const v = Number(m[0].replace(/,/g, ''));
  return Number.isFinite(v) ? v : 0;
}

// A text input that reads like a number: separators when you leave it,
// plain digits while you type, and no letters get in.
export function attachNumberField(el, { decimals = 2 } = {}) {
  if (!el) return;
  const format = () => {
    if (el.value === '' || el.value === '-') return;
    el.value = fmtNumber(parseNumber(el.value), decimals);
  };
  el.addEventListener('focus', () => {
    if (el.value === '') return;
    el.value = String(parseNumber(el.value));
    el.select && el.select();
  });
  el.addEventListener('blur', format);
  el.addEventListener('change', format);
  el.addEventListener('input', () => {
    const v = el.value;
    if (/[^\d.,\-]/.test(v)) el.value = v.replace(/[^\d.,\-]/g, '');
  });
  format();
}
