import { startApp } from '../_shared/tracker-app.js';
import { countAr, countEn } from '../_shared/format.js';
import { CONFIG } from './config.js';
import { shiftNet, totalsByCurrency, byPlatform } from './logic.js';

startApp({
  db: 'nw.rideshare', table: CONFIG.table, supabaseUrl: CONFIG.supabaseUrl, supabaseAnonKey: CONFIG.supabaseAnonKey, currency: 'EGP',
  fields: [
    { id: 'date', label: 'date', type: 'date', required: true },
    { id: 'platform', label: 'platform', type: 'text' },
    { id: 'hours', label: 'hours', type: 'number', decimals: 1 },
    { id: 'gross', label: 'gross', type: 'number', required: true },
    { id: 'tips', label: 'tips', type: 'number' },
    { id: 'fuel', label: 'fuel', type: 'number' },
    { id: 'currency', label: 'currency', type: 'text', max: 3 },
    { id: 'note', label: 'note', type: 'text', wide: true },
  ],
  copy: {
    ar: {
      title: 'دخل سائق النقل', sub: 'ما تكسبه في الساعة بعد حصة السيارة',
      date: 'التاريخ', platform: 'التطبيق', hours: 'الساعات', gross: 'الإجمالي', tips: 'البقشيش', fuel: 'بنزين', currency: 'العملة', note: 'ملاحظة',
      save: 'احفظ', cancel: 'إلغاء', edit: 'عدّل', del: 'احذف', month: 'الشهر', all: 'كل الشهور', export: 'صدّر CSV',
      chartHead: 'آخر 6 شهور', net: 'الصافي', hoursT: 'الساعات', perHour: 'في الساعة', shifts: 'ورديات', fuelT: 'بنزين',
      heroLabel: 'صافي الشهر', heroSub: '{n} وردية · {h} ساعة',
      saved: 'اتحفظ', deleted: 'اتحذف', emptyTitle: 'لسه مفيش ورديات', emptyHint: 'سجّل أول وردية: الساعات والإجمالي والبنزين، والصافي وسعر الساعة يتحسبوا لوحدهم.',
      localOnly: 'محلي على الجهاز', lastSync: 'آخر مزامنة', foot: 'الملف بيشتغل على جهازك، والبيانات تفضل لك.', back: 'رجوع للموقع',
    },
    en: {
      title: 'Rideshare income', sub: 'What you earn per hour after the car costs',
      date: 'Date', platform: 'Platform', hours: 'Hours', gross: 'Gross', tips: 'Tips', fuel: 'Fuel', currency: 'Currency', note: 'Note',
      save: 'Save', cancel: 'Cancel', edit: 'Edit', del: 'Delete', month: 'Month', all: 'All months', export: 'Export CSV',
      chartHead: 'Last 6 months', net: 'Net', hoursT: 'Hours', perHour: 'Per hour', shifts: 'shifts', fuelT: 'Fuel',
      heroLabel: 'Net this month', heroSub: '{n} shifts · {h} hours',
      saved: 'Saved', deleted: 'Deleted', emptyTitle: 'No shifts yet', emptyHint: 'Log the first shift: hours, gross and fuel. Net and hourly are worked out for you.',
      localOnly: 'On this device only', lastSync: 'Last sync', foot: 'Works on your device, and the data stays yours.', back: 'Back to the site',
    },
  },
  valueOf: (r) => shiftNet(r).net,
  hero: (rows, lang, money, t) => {
    const tot = totalsByCurrency(rows);
    const cur = Object.keys(tot)[0] || 'EGP';
    const v = tot[cur] || { net: 0, hours: 0, shifts: 0 };
    return {
      label: t('heroLabel'),
      value: money(v.net, cur),
      sub: [
        lang === 'ar' ? { text: countAr(v.shifts, 'وردية واحدة', 'ورديات', 'وردية') } : { text: countEn(v.shifts, 'one shift', 'shifts'), dir: 'ltr' },
        lang === 'ar' ? { text: countAr(v.hours, 'ساعة واحدة', 'ساعات', 'ساعة') } : { text: countEn(v.hours, 'one hour', 'hours'), dir: 'ltr' },
        ...(v.perHour ? [{ text: `${money(v.perHour, cur)}/${t('perHour')}`, dir: 'ltr' }] : []),
      ],
    };
  },
  totals: (rows, lang, money, t) => {
    const tot = totalsByCurrency(rows);
    return Object.entries(tot).map(([c, v]) => ({
      currency: c,
      rows: [
        { label: t('net'), value: money(v.net, c), cls: 'pos' },
        { label: t('perHour'), value: v.perHour ? money(v.perHour, c) : '—' },
        { label: t('fuelT'), value: money(v.fuel, c), cls: 'neg' },
        { label: t('shifts'), value: String(v.shifts) },
        { label: t('hoursT'), value: String(v.hours) },
      ],
    }));
  },
  rowView: (p, lang, money, t, dateLabel) => {
    const s = shiftNet(p);
    return {
      title: p.platform || '—',
      chips: [{ text: `${s.hours} ${t('hoursT')}`, cls: '' }, { text: s.perHour ? `${money(s.perHour, p.currency || 'EGP')}/${t('perHour')}` : '—', cls: s.net > 0 ? 'pos' : 'warn' }],
      meta: dateLabel(p.date),
      note: p.note,
      amount: money(s.net, p.currency || 'EGP'),
      amtCls: s.net > 0 ? 'pos' : 'neg',
      dot: s.net > 0 ? 'pos' : 'neg',
    };
  },
});
