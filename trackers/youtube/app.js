import { startApp } from '../_shared/tracker-app.js';
import { CONFIG } from './config.js';
import { bySource, totalByCurrency, byVideo, inMonth } from './logic.js';
import { countAr, countEn } from '../_shared/format.js';

const SRC = { ar: { ads: 'إعلانات', sponsor: 'رعاية', affiliate: 'أفلييت', membership: 'عضوية', other: 'أخرى' }, en: { ads: 'Ads', sponsor: 'Sponsor', affiliate: 'Affiliate', membership: 'Membership', other: 'Other' } };

startApp({
  db: 'nw.youtube', table: CONFIG.table, supabaseUrl: CONFIG.supabaseUrl, supabaseAnonKey: CONFIG.supabaseAnonKey, currency: 'EGP',
  fields: [
    { id: 'date', label: 'date', type: 'date', required: true },
    { id: 'video', label: 'video', type: 'text', wide: true },
    { id: 'source', label: 'source', type: 'select', options: ['ads', 'sponsor', 'affiliate', 'membership', 'other'].map((v) => ({ value: v, label: 'src_' + v })) },
    { id: 'amount', label: 'amount', type: 'number', required: true },
    { id: 'currency', label: 'currency', type: 'text', max: 3 },
    { id: 'note', label: 'note', type: 'text', wide: true },
  ],
  copy: {
    ar: {
      title: 'دخل قناة يوتيوب', sub: 'كل مصدر دخل وكل رعاية، وما كسبته القناة',
      date: 'التاريخ', video: 'الفيديو / الحلقة', source: 'المصدر', amount: 'المبلغ', currency: 'العملة', note: 'ملاحظة',
      src_ads: 'إعلانات', src_sponsor: 'رعاية', src_affiliate: 'أفلييت', src_membership: 'عضوية', src_other: 'أخرى',
      save: 'احفظ', cancel: 'إلغاء', edit: 'عدّل', del: 'احذف', month: 'الشهر', all: 'كل الشهور', export: 'صدّر CSV',
      chartHead: 'آخر 6 شهور', net: 'الإجمالي', total: 'دخل الشهر', pieces: 'مدخلات', perSource: 'المصادر',
      heroLabel: 'دخل الشهر', heroSub: '{n} مدخل · {v} فيديو',
      saved: 'اتحفظ', deleted: 'اتحذف', emptyTitle: 'لسه مفيش دخل مسجّل', emptyHint: 'سجّل أول مصدر دخل: إعلانات، رعاية، أو أفلييت.',
      localOnly: 'محلي على الجهاز', lastSync: 'آخر مزامنة', foot: 'الملف بيشتغل على جهازك، والبيانات تفضل لك.', back: 'رجوع للموقع',
    },
    en: {
      title: 'YouTube channel income', sub: 'Every stream, every sponsor deal, what the channel earned',
      date: 'Date', video: 'Video / episode', source: 'Source', amount: 'Amount', currency: 'Currency', note: 'Note',
      src_ads: 'Ads', src_sponsor: 'Sponsor', src_affiliate: 'Affiliate', src_membership: 'Membership', src_other: 'Other',
      save: 'Save', cancel: 'Cancel', edit: 'Edit', del: 'Delete', month: 'Month', all: 'All months', export: 'Export CSV',
      chartHead: 'Last 6 months', net: 'Total', total: 'Month income', pieces: 'entries', perSource: 'Sources',
      heroLabel: 'This month', heroSub: '{n} entries · {v} videos',
      saved: 'Saved', deleted: 'Deleted', emptyTitle: 'No income logged yet', emptyHint: 'Log the first stream: ads, a sponsor, or affiliate.',
      localOnly: 'On this device only', lastSync: 'Last sync', foot: 'Works on your device, and the data stays yours.', back: 'Back to the site',
    },
  },
  valueOf: (r) => Number(r.amount) || 0,
  hero: (rows, lang, money, t) => {
    const tot = totalByCurrency(rows);
    const cur = Object.keys(tot)[0] || 'EGP';
    return {
      label: t('heroLabel'),
      value: money(tot[cur] || 0, cur),
      sub: lang === 'ar'
        ? [{ text: countAr(rows.length, 'مدخل واحد', 'مدخلات', 'مدخل') }, { text: countAr(new Set(rows.map((r) => r.video).filter(Boolean)).size, 'فيديو واحد', 'فيديو', 'فيديو') }]
        : [{ text: countEn(rows.length, 'one entry', 'entries'), dir: 'ltr' }, { text: countEn(new Set(rows.map((r) => r.video).filter(Boolean)).size, 'one video', 'videos'), dir: 'ltr' }],
    };
  },
  totals: (rows, lang, money, t) => {
    const tot = totalByCurrency(rows);
    const src = bySource(rows);
    return Object.entries(tot).map(([c, v]) => ({
      currency: c,
      rows: [
        { label: t('total'), value: money(v, c), cls: 'pos' },
        ...Object.entries(src[c] || {}).map(([s, sv]) => ({ label: SRC[lang][s], value: money(sv, c) })),
        { label: t('pieces'), value: String(rows.length) },
      ],
    }));
  },
  rowView: (p, lang, money, t, dateLabel) => ({
    title: p.video || t('src_' + p.source),
    chips: [{ text: t('src_' + p.source), cls: p.source === 'sponsor' ? 'pos' : '' }],
    meta: dateLabel(p.date),
    note: p.note,
    amount: money(Number(p.amount) || 0, p.currency || 'EGP'),
    amtCls: 'pos',
    dot: 'pos',
  }),
});
