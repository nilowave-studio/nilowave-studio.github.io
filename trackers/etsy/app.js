import { startApp } from '../_shared/tracker-app.js';
import { countAr, countEn } from '../_shared/format.js';
import { CONFIG } from './config.js';
import { orderNet, profitByCurrency, margin } from './logic.js';

startApp({
  db: 'nw.etsy', table: CONFIG.table, supabaseUrl: CONFIG.supabaseUrl, supabaseAnonKey: CONFIG.supabaseAnonKey, currency: 'EGP',
  fields: [
    { id: 'date', label: 'date', type: 'date', required: true },
    { id: 'order', label: 'order', type: 'text' },
    { id: 'product', label: 'product', type: 'text', wide: true },
    { id: 'gross', label: 'gross', type: 'number', required: true },
    { id: 'fees', label: 'fees', type: 'number' },
    { id: 'shipping', label: 'shipping', type: 'number' },
    { id: 'currency', label: 'currency', type: 'text', max: 3 },
    { id: 'note', label: 'note', type: 'text', wide: true },
  ],
  copy: {
    ar: {
      title: 'ملف أرباح بائع Etsy', sub: 'الربح الحقيقي لكل طلب ومنتج وشهر',
      date: 'التاريخ', order: 'رقم الطلب', product: 'المنتج', gross: 'الإجمالي', fees: 'رسوم Etsy', shipping: 'الشحن', currency: 'العملة', note: 'ملاحظة',
      save: 'احفظ', cancel: 'إلغاء', edit: 'عدّل', del: 'احذف', month: 'الشهر', all: 'كل الشهور', export: 'صدّر CSV',
      chartHead: 'آخر 6 شهور', net: 'الصافي', grossT: 'الإجمالي', feesT: 'الرسوم', orders: 'طلبات', marginT: 'الهامش',
      heroLabel: 'صافي الشهر', heroSub: '{n} طلب · هامش {m}٪',
      saved: 'اتحفظ', deleted: 'اتحذف', emptyTitle: 'لسه مفيش طلبات', emptyHint: 'سجّل أول طلب: الإجمالي والرسوم والشحن، والصافي يتحسب لوحده.',
      localOnly: 'محلي على الجهاز', lastSync: 'آخر مزامنة', foot: 'الملف بيشتغل على جهازك، والبيانات تفضل لك.', back: 'رجوع للموقع',
    },
    en: {
      title: 'Etsy seller profit', sub: 'Real profit per order, product and month',
      date: 'Date', order: 'Order no.', product: 'Product', gross: 'Gross', fees: 'Etsy fees', shipping: 'Shipping', currency: 'Currency', note: 'Note',
      save: 'Save', cancel: 'Cancel', edit: 'Edit', del: 'Delete', month: 'Month', all: 'All months', export: 'Export CSV',
      chartHead: 'Last 6 months', net: 'Net', grossT: 'Gross', feesT: 'Fees', orders: 'orders', marginT: 'Margin',
      heroLabel: 'Net this month', heroSub: '{n} orders · {m}% margin',
      saved: 'Saved', deleted: 'Deleted', emptyTitle: 'No orders yet', emptyHint: 'Log the first order: gross, fees and shipping. Net is worked out for you.',
      localOnly: 'On this device only', lastSync: 'Last sync', foot: 'Works on your device, and the data stays yours.', back: 'Back to the site',
    },
  },
  valueOf: (r) => orderNet(r).net,
  hero: (rows, lang, money, t) => {
    const p = profitByCurrency(rows);
    const cur = Object.keys(p)[0] || 'EGP';
    const v = p[cur] || { gross: 0, net: 0, count: 0 };
    return {
      label: t('heroLabel'),
      value: money(v.net, cur),
      sub: [
        lang === 'ar' ? { text: countAr(v.count, 'طلب واحد', 'طلبات', 'طلب') } : { text: countEn(v.count, 'one order', 'orders'), dir: 'ltr' },
        { text: `${margin(v.gross, v.net) == null ? '—' : margin(v.gross, v.net)}%`, dir: 'ltr' },
      ],
    };
  },
  totals: (rows, lang, money, t) => {
    const p = profitByCurrency(rows);
    return Object.entries(p).map(([c, v]) => ({
      currency: c,
      rows: [
        { label: t('grossT'), value: money(v.gross, c) },
        { label: t('feesT'), value: money(v.fees, c), cls: 'neg' },
        { label: t('net'), value: money(v.net, c), cls: 'pos' },
        { label: t('orders'), value: `${v.count} · ${margin(v.gross, v.net) == null ? '—' : margin(v.gross, v.net)}%` },
      ],
    }));
  },
  rowView: (p, lang, money, t, dateLabel) => {
    const n = orderNet(p);
    return {
      title: p.product || p.order || '—',
      chips: [{ text: p.order || '', cls: '' }, { text: t('net') + ' ' + Math.round((n.net / (n.gross || 1)) * 100) + '%', cls: n.net > 0 ? 'pos' : 'warn' }],
      meta: dateLabel(p.date),
      note: p.note,
      amount: money(n.net, p.currency || 'EGP'),
      amtCls: n.net > 0 ? 'pos' : 'neg',
      dot: n.net > 0 ? 'pos' : 'neg',
    };
  },
});
