/* Nilo Cars v0.9.0 by Nilowave Studio. Nilowave Studio Licence 1.0. No accounts, no tracking: everything lives in this browser only. */
(function () {
  'use strict';
var NILO_MARK = function (s) { return '<svg class="mini-logo" viewBox="0 0 48 48" width="' + s + '" height="' + s + '" aria-hidden="true"><circle cx="24" cy="20" r="9" fill="#c9a24b"/><path d="M4 34c5-6 9-6 14 0s9 6 14 0 9-6 12 0" fill="none" stroke="#3f7d8c" stroke-width="3" stroke-linecap="round"/><path d="M4 41c5-6 9-6 14 0s9 6 14 0 9-6 12 0" fill="none" stroke="#c9a24b" stroke-width="3" stroke-linecap="round" opacity=".65"/></svg>'; };

function niloMini(kind, size) {
  var S = 'fill="none" stroke="#C9A24B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"', F = ' fill="rgba(201,162,75,.2)"';
  var g = {
    book: '<path d="M32 14C26 9 17 9 10 11V38C17 36 26 36 32 41C38 36 47 36 54 38V11C47 9 38 9 32 14Z" ' + S + F + '/><path d="M32 14V41" ' + S + '/>',
    brief: '<rect x="11" y="18" width="42" height="26" rx="5" ' + S + F + '/><path d="M24 18v-3a4 4 0 014-4h8a4 4 0 014 4v3M11 30h42" ' + S + '/>',
    house: '<path d="M8 28L32 9L56 28" ' + S + '/><path d="M15 25V44H49V25" ' + S + F + '/><path d="M27 44V33h10v11" ' + S + '/>',
    car: '<path d="M4 38C3 38 2.5 36 3 34L5 30C6 28 8 28 10 27L24 25C28 21 33 19 38 19H44C49 19 53 22 57 25L60 26C62 27 62 30 62 33V36C62 37 61 38 60 38" ' + S + F + '/><circle cx="17" cy="38" r="5" fill="#0B1220" ' + S + '/><circle cx="49" cy="38" r="5" fill="#0B1220" ' + S + '/>'
  };
  return '<svg class="mini-logo" viewBox="0 0 64 64" width="' + size + '" height="' + size + '" aria-hidden="true">' + g[kind] + '<path d="M5 54c6-5 12-5 18 0s12 5 18 0 12-5 18 0" ' + S + ' opacity=".9"/></svg>';
}

  var V = window.NILO_VERSION, KEY = 'nilo-cars-v1';
  var LINKS = [['Nilo Freelance', 'https://nilowave.pages.dev/nilo-freelance/', 'briefcase'], ['Nilo Finishes', 'https://nilowave.pages.dev/nilo-finishes/', 'ruler'], ['Nilo Courses', 'https://nilowave.pages.dev/nilo-courses/', 'book'], ['Nilowave', 'https://nilowave.pages.dev/', 'globe']];
  var SOCIALS = [['YouTube', 'https://www.youtube.com/@Nilowave', 'youtube'], ['Instagram', 'https://www.instagram.com/nilowave.studio/', 'instagram'], ['TikTok', 'https://www.tiktok.com/@nilowave.studio', 'tiktok'], ['Gumroad', 'https://nilowave.gumroad.com/', 'gumroad'], ['Payhip', 'https://payhip.com/Nilowave', 'payhip'], ['Ko-fi', 'https://ko-fi.com/nilowave', 'kofi']];
  var BRAND_P = { whatsapp: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z', linkedin: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z', youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z', instagram: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z', tiktok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z', gumroad: 'M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0Zm-.007 5.12c4.48 0 5.995 3.025 6.064 4.744h-3.239c-.069-.962-.897-2.406-2.896-2.406-2.136 0-3.514 1.857-3.514 4.126 0 2.27 1.378 4.125 3.514 4.125 1.93 0 2.758-1.512 3.103-3.025h-3.103v-1.238h6.509v6.327h-2.855v-3.989c-.207 1.444-1.102 4.264-4.617 4.264-3.516 0-5.584-2.82-5.584-6.326 0-3.645 2.276-6.602 6.618-6.602z', payhip: 'M3.695 0A3.696 3.696 0 0 0 0 3.695v12.92A7.384 7.384 0 0 0 7.385 24h12.92A3.696 3.696 0 0 0 24 20.305V0H3.695zm11.653 5.604a3.88 3.88 0 0 1 .166 0 3.88 3.88 0 0 1 2.677 1.132 3.88 3.88 0 0 1 0 5.48l-.36.356c-1.826-1.825-3.648-3.656-5.476-5.482l.358-.354a3.88 3.88 0 0 1 2.635-1.132zm-6.627.125a3.88 3.88 0 0 1 2.566 1c2.068 2.062 4.127 4.133 6.192 6.199l-5.481 5.482-6.19-6.203C3.549 9.7 5.346 5.702 8.722 5.729zm-1.744 1.71a.464.464 0 0 0-.465.465v1.817c0 .256.208.463.465.463h1.816a.464.464 0 0 0 .463-.463l.008-1.817A.464.464 0 0 0 8.8 7.44H6.977z', kofi: 'M11.351 2.715c-2.7 0-4.986.025-6.83.26C2.078 3.285 0 5.154 0 8.61c0 3.506.182 6.13 1.585 8.493 1.584 2.701 4.233 4.182 7.662 4.182h.83c4.209 0 6.494-2.234 7.637-4a9.5 9.5 0 0 0 1.091-2.338C21.792 14.688 24 12.22 24 9.208v-.415c0-3.247-2.13-5.507-5.792-5.87-1.558-.156-2.65-.208-6.857-.208m0 1.947c4.208 0 5.09.052 6.571.182 2.624.311 4.13 1.584 4.13 4v.39c0 2.156-1.792 3.844-3.87 3.844h-.935l-.156.649c-.208 1.013-.597 1.818-1.039 2.546-.909 1.428-2.545 3.064-5.922 3.064h-.805c-2.571 0-4.831-.883-6.078-3.195-1.09-2-1.298-4.155-1.298-7.506 0-2.181.857-3.402 3.012-3.714 1.533-.233 3.559-.26 6.39-.26m6.547 2.287c-.416 0-.65.234-.65.546v2.935c0 .311.234.545.65.545 1.324 0 2.051-.754 2.051-2s-.727-2.026-2.052-2.026m-10.39.182c-1.818 0-3.013 1.48-3.013 3.142 0 1.533.858 2.857 1.949 3.897.727.701 1.87 1.429 2.649 1.896a1.47 1.47 0 0 0 1.507 0c.78-.467 1.922-1.195 2.623-1.896 1.117-1.039 1.974-2.364 1.974-3.897 0-1.662-1.247-3.142-3.039-3.142-1.065 0-1.792.545-2.338 1.298-.493-.753-1.246-1.298-2.312-1.298' };

  var FOUNDER_LINKS = [['WhatsApp', 'https://wa.me/201123463717', 'whatsapp'], ['Instagram', 'https://www.instagram.com/raheem_universe/', 'instagram'], ['LinkedIn', 'https://www.linkedin.com/in/mohamed-abdel-raheem-6b4094292/', 'linkedin']];
  function socIc(k, s) { return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + BRAND_P[k] + '"/></svg>'; }
  function blank() { return { lang: 'ar', cars: [], cur: '', svc: [], fuel: [], exp: [], docs: [], trips: [], chk: { buy: {}, sell: {} }, money: 'ج.م', notif: false, notified: {}, shops: [], photos: [], ec: {}, w: { res: {}, fin: { mode: 'annuity' }, trip: { round: '1', pax: 1 } }, budget: { total: '', fuel: '' } }; }
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) { var b = blank(); for (var k in b) if (s[k] === undefined) s[k] = b[k]; return s; } } catch (e) {} return blank(); }
  var st = load();
  function setTitle() { try { var m = document.querySelector('meta[name="title-' + st.lang + '"]'); if (m) document.title = m.getAttribute('content'); } catch (e) {} }
  setTitle();
  try { var qm = /[?&]lang=(ar|en)(?:&|$)/.exec(location.search); if (qm && st.lang !== qm[1]) { st.lang = qm[1]; localStorage.setItem(KEY, JSON.stringify(st)); setTitle(); } } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function L(ar, en) { return st.lang === 'ar' ? ar : en; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return st.lang === 'ar' ? String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : String(n); }
  function KM() { return st.lang === 'ar' ? ' كم' : ' km'; }
  function r1(x) { return Math.round(x * 10) / 10; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function fmt(n, d) { n = Number(n) || 0; var v = d === 1 ? r1(n) : d === 2 ? r2(n) : Math.round(n); return num(v.toLocaleString('en-US', { maximumFractionDigits: d || 0 })); }
  function money(n) { return fmt(n, 0) + ' ' + esc(st.money); }
  function toast(m) { var e = document.getElementById('toast'); e.textContent = m; e.className = 'toast on'; setTimeout(function () { e.className = 'toast'; }, 2200); }
  function uid() { return Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-3); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addMonths(iso, m) { var d = new Date(iso + 'T00:00:00'); d.setMonth(d.getMonth() + m); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function daysTo(iso) { return Math.round((new Date(iso + 'T00:00:00') - new Date(today() + 'T00:00:00')) / 86400000); }
  function route() { return location.hash.replace(/^#\/?/, '').split('/'); }
  function car() { return st.cars.filter(function (c) { return c.id === st.cur; })[0] || st.cars[0] || null; }
  function mine(arr) { var c = car(); return c ? arr.filter(function (x) { return x.car === c.id; }) : []; }
  function byDate(a, b) { return a.date < b.date ? 1 : a.date > b.date ? -1 : 0; }
  function typeName(list, id) { var x = list.filter(function (y) { return y[0] === id; })[0]; return x ? (st.lang === 'ar' ? x[1] : x[2]) : id; }
  function odo(c) {
    if (!c) return 0; var m = Number(c.odo) || 0;
    st.svc.concat(st.fuel, st.trips.map(function (t) { return { car: t.car, km: t.endKm }; })).forEach(function (x) { if (x.car === c.id && Number(x.km) > m) m = Number(x.km); });
    return m;
  }

  function ic(name, sz) {
    sz = sz || 22;
    var P = {
      home: '<path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5" opacity=".45"/><path d="M9 21v-6h6v6"/>',
      glyph: '<circle cx="12" cy="9" r="3.6"/><path d="M12 2.2v2.4M12 13.4v2.4M5.2 9h2.4M16.4 9h2.4" opacity=".5"/><path d="M3 19c1.5-1.7 3-1.7 4.5 0s3 1.7 4.5 0 3-1.7 4.5 0 3 1.7 4.5 0"/>',
      wrench: '<path d="M14.7 6.3a4.5 4.5 0 015.6 5.6L12 20.2a2.1 2.1 0 01-3-3l8.3-8.3z" opacity=".45"/><path d="M14.7 6.3a4.5 4.5 0 00-5.9 5.9L3 18v3h3l5.8-5.8"/>',
      fuel: '<path d="M4 21V5a2 2 0 012-2h7a2 2 0 012 2v16" opacity=".45"/><path d="M3 21h13M7 8h5"/><path d="M15 9l3 2v6a1.5 1.5 0 003 0v-8l-3-3"/>',
      doc: '<path d="M7 2h7l5 5v13a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2z" opacity=".45"/><path d="M14 2v5h5M9 13h6M9 17h4"/>',
      route: '<circle cx="6" cy="18" r="2.4"/><circle cx="18" cy="6" r="2.4" opacity=".45"/><path d="M8.4 18H15a3 3 0 000-6H9a3 3 0 010-6h6.6"/>',
      chart: '<path d="M4 3.5V20h16.5"/><rect x="7.5" y="12" width="3" height="5.5" rx="1" opacity=".45"/><rect x="12.5" y="8" width="3" height="9.5" rx="1"/><rect x="17.5" y="5" width="3" height="12.5" rx="1" opacity=".45"/>',
      calc: '<rect x="5" y="2.5" width="14" height="19" rx="2.5" opacity=".45"/><path d="M8.5 7h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
      check: '<circle cx="12" cy="12" r="9" opacity=".45"/><path d="M8 12.5l2.7 2.7L16.5 9"/>',
      cam: '<rect x="3" y="7" width="18" height="13" rx="2.5" opacity=".45"/><circle cx="12" cy="13.5" r="3.4"/><path d="M8.6 7l1.3-2.2h4.2L15.4 7"/>',
      alert: '<path d="M12 3l10 18H2z" opacity=".45"/><path d="M12 10v5M12 18h.01"/>',
      car: '<path d="M3.5 16.5v-3.2c0-.8.3-1.5.8-2.1L6.3 8c.5-1 1.4-1.6 2.5-1.6h6.4c1.1 0 2 .6 2.5 1.6l2 3.2c.5.6.8 1.3.8 2.1v3.2" opacity=".45"/><path d="M3.5 16.5h17v2h-3v-1.2H6.5v1.2h-3z"/><path d="M7 11h10"/><circle cx="7.2" cy="13.8" r="1" fill="#C9A24B" stroke="none"/><circle cx="16.8" cy="13.8" r="1" fill="#C9A24B" stroke="none"/>',
      more: '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2" opacity=".45"/><circle cx="19" cy="12" r="2"/>',
      wallet: '<rect x="3" y="6" width="18" height="14" rx="3" opacity=".45"/><path d="M3 10h18M16 15h2"/><path d="M5 6l11-3v3"/>',
      scale: '<path d="M12 3v18M6 21h12"/><path d="M5 7h14" opacity=".45"/><path d="M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z"/>',
      bell: '<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z" opacity=".45"/><path d="M10 21h4"/>',
      briefcase: '<rect x="3" y="7" width="18" height="13" rx="2.5" opacity=".45"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18M11 13v2h2v-2"/>',
      ruler: '<path d="M3 17L17 3l4 4L7 21z" opacity=".45"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" opacity=".45"/><path d="M9 7h7M9 11h5"/>',
      globe: '<circle cx="12" cy="12" r="9" opacity=".45"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2.5" opacity=".45"/><path d="M3.5 7l8.5 6 8.5-6"/>',
      user: '<circle cx="12" cy="8" r="4" opacity=".45"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
      down: '<path d="M12 3v12" opacity=".45"/><path d="M6 10l6 6 6-6"/><path d="M4 21h16"/>'
    };
    var body = (P[name] || P.car).replace(/ opacity="\.45"/g, ' fill="#C9A24B" fill-opacity=".2" stroke-opacity=".75"');
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  /* ---------- derived data ---------- */
  function fuelStats(c) {
    var f = st.fuel.filter(function (x) { return x.car === c.id && Number(x.km) > 0 && Number(x.l) > 0; }).sort(function (a, b) { return a.km - b.km; });
    var lastFull = null, acc = 0, segL = 0, segKm = 0, last = null;
    f.forEach(function (x) {
      if (lastFull) { acc += Number(x.l); if (x.full) { var dk = x.km - lastFull.km; if (dk > 0) { segL += acc; segKm += dk; last = acc / dk * 100; } acc = 0; lastFull = x; } }
      else if (x.full) { lastFull = x; acc = 0; }
    });
    var tl = 0, tc = 0; f.forEach(function (x) { tl += Number(x.l); tc += Number(x.cost) || 0; });
    return { avg: segKm > 0 ? segL / segKm * 100 : null, last: last, litres: tl, cost: tc, n: f.length };
  }
  function totals(c) {
    var s = 0, f = 0, e = 0;
    st.svc.forEach(function (x) { if (x.car === c.id) s += Number(x.cost) || 0; });
    st.fuel.forEach(function (x) { if (x.car === c.id) f += Number(x.cost) || 0; });
    st.exp.forEach(function (x) { if (x.car === c.id) e += Number(x.amt) || 0; });
    var kms = []; st.fuel.concat(st.svc).forEach(function (x) { if (x.car === c.id && Number(x.km) > 0) kms.push(Number(x.km)); });
    var span = kms.length > 1 ? Math.max.apply(null, kms) - Math.min.apply(null, kms) : 0;
    var all = s + f + e;
    return { svc: s, fuel: f, exp: e, all: all, span: span, perKm: span > 0 ? all / span : null };
  }
  function dueList(c) {
    var out = [], km = odo(c), seen = {};
    st.svc.filter(function (x) { return x.car === c.id; }).sort(byDate).forEach(function (x) {
      if (seen[x.type]) return; seen[x.type] = 1;
      if (!x.nextKm && !x.nextDate) return;
      var dk = x.nextKm ? Number(x.nextKm) - km : null, dd = x.nextDate ? daysTo(x.nextDate) : null, lvl = '';
      if ((dk !== null && dk < 0) || (dd !== null && dd < 0)) lvl = 'red'; else if ((dk !== null && dk <= 500) || (dd !== null && dd <= 30)) lvl = 'amber';
      out.push({ kind: 'svc', item: x, dk: dk, dd: dd, lvl: lvl });
    });
    return out;
  }
  function docList(c) {
    return st.docs.filter(function (x) { return x.car === c.id && x.exp; }).map(function (x) {
      var dd = daysTo(x.exp); return { kind: 'doc', item: x, dd: dd, lvl: dd < 0 ? 'red' : dd <= 30 ? 'amber' : '' };
    }).sort(function (a, b) { return a.dd - b.dd; });
  }
  function alerts() {
    var out = [];
    st.cars.forEach(function (c) {
      dueList(c).forEach(function (d) { if (d.lvl) out.push({ lvl: d.lvl, car: c, txt: typeName(NC_SERVICES, d.item.type) + ': ' + (d.dk !== null && (d.dk < 0 || d.dk <= 500) ? (d.dk < 0 ? L('تجاوزت الموعد بـ ', 'overdue by ') + fmt(-d.dk) + KM() : L('متبقي ', 'in ') + fmt(d.dk) + KM()) : '') + (d.dd !== null && (d.dd < 0 || d.dd <= 30) ? (d.dk !== null && (d.dk < 0 || d.dk <= 500) ? ' / ' : '') + (d.dd < 0 ? L('متأخر ', 'late ') + num(-d.dd) + L(' يوم', ' d') : L('بعد ', 'in ') + num(d.dd) + L(' يوم', ' d')) : ''), key: 's' + d.item.id });
      });
      docList(c).forEach(function (d) { if (d.lvl) out.push({ lvl: d.lvl, car: c, txt: typeName(NC_DOC_TYPES, d.item.type) + ': ' + (d.dd < 0 ? L('منتهية منذ ', 'expired ') + num(-d.dd) + L(' يوم', ' d ago') : L('تنتهي بعد ', 'expires in ') + num(d.dd) + L(' يوم', ' d')), key: 'd' + d.item.id }); });
    });
    st.cars.forEach(function (c0) { tyreStatus(c0).forEach(function (x) { if (x.lvl) out.push({ lvl: x.lvl, car: c0, txt: x.txt, key: x.id + c0.id + (x.lvl) }); }); });
    var cc = car(); if (cc) budgetStatus(cc).forEach(function (x) { if (x.lvl) out.push({ lvl: x.lvl, car: cc, txt: x.label + ': ' + (x.lvl === 'red' ? L('تجاوزت السقف (', 'cap passed (') : L('وصلت إلى ', 'reached ')) + num(Math.round(x.pct)) + '%' + (x.lvl === 'red' ? ')' : ''), key: x.id + today().slice(0, 7) + x.lvl }); });
    return out.sort(function (a, b) { return a.lvl === b.lvl ? 0 : a.lvl === 'red' ? -1 : 1; });
  }
  function notify() {
    if (!st.notif || !('Notification' in window) || Notification.permission !== 'granted') return;
    var td = today(), ch = false;
    alerts().forEach(function (a) {
      var k = a.key + td; if (st.notified[k]) return; st.notified[k] = 1; ch = true;
      var title = 'Nilo Cars · ' + a.car.name, opts = { body: a.txt, icon: 'icons/icon-192.png', tag: a.key };
      if ('serviceWorker' in navigator) navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.showNotification(title, opts); else new Notification(title, opts); }).catch(function () {});
      else new Notification(title, opts);
    });
    if (ch) { var keys = Object.keys(st.notified); if (keys.length > 300) keys.slice(0, keys.length - 300).forEach(function (k) { delete st.notified[k]; }); save(); }
  }

  /* ---------- shell, install and update ---------- */
  function standalone() { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } }
  function isIOS() { var u = navigator.userAgent; return /iphone|ipad|ipod/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1); }
  var deferred = null, updState = '', refreshing = false;
  function shell(body, active) {
    document.documentElement.lang = st.lang; document.documentElement.dir = st.lang === 'ar' ? 'rtl' : 'ltr';
    var tabs = [['', 'home', L('الرئيسية', 'Home')], ['log', 'wrench', L('السجل', 'Log')], ['docs', 'doc', L('المستندات', 'Documents')], ['tools', 'calc', L('أدوات', 'Tools')], ['more', 'more', L('المزيد', 'More')]];
    var nav = '<nav class="bnav" aria-label="Main">' + tabs.map(function (x) { return '<a href="#/' + x[0] + '" class="' + (active === x[0] ? 'on' : '') + '">' + ic(x[1], 21) + '<span>' + x[2] + '</span></a>'; }).join('') + '</nav>';
    return '<header class="top"><a class="brand" href="#/">' + NILO_MARK(30) + 'Nilo Cars</a><span class="sp"></span>' +
      (standalone() ? '' : '<button class="btn sm" id="ib" type="button">' + L('تثبيت', 'Install') + '</button>') + '<button class="langseg" id="lp" type="button" aria-label="Language" dir="ltr"><span class="' + (st.lang === 'ar' ? 'on' : '') + '">ع</span><span class="' + (st.lang === 'en' ? 'on' : '') + '">EN</span></button></header>' +
      '<main class="wrap">' + (navigator.onLine ? '' : '<div class="offline noprint">' + L('أنت غير متصل. التطبيق يعمل بالكامل دون إنترنت.', 'You are offline. The app works fully without internet.') + '</div>') + body + footHtml() + '</main>' + nav;
  }
  function niloFooterRows(ar) {
    var T = function (a, e) { return ar ? a : e; };
    var ico = {
      ig: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/></svg>',
      tt: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M16.5 3h-2.7v11.2a2.6 2.6 0 1 1-2.2-2.6V9a5.2 5.2 0 1 0 4.9 5.2V8.6a6 6 0 0 0 3.5 1.1V7.1a3.4 3.4 0 0 1-3.5-3.4z"/></svg>',
      yt: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M21.6 7.6a2.5 2.5 0 0 0-1.8-1.8C18.2 5.4 12 5.4 12 5.4s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.6 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.4 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.4zM10 15.1V8.9l5.2 3.1z"/></svg>',
      pin: '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor"><path d="M12.2 2C7 2 4.3 5.4 4.3 8.8c0 1.7 1 3.8 2.5 4.4.3.1.4 0 .5-.2l.3-1.2c0-.1 0-.2-.1-.3a3.6 3.6 0 0 1-.8-2.3c0-2.3 1.7-4.4 4.7-4.4 2.6 0 4.4 1.7 4.4 4.1 0 2.8-1.4 4.9-3.3 4.9-1 0-1.8-.9-1.6-1.9l.5-2.1c.2-.7.2-1.3 0-1.7-.2-.4-.6-.7-1.1-.7-.9 0-1.7 1-1.7 2.2 0 .8.3 1.4.3 1.4l-1.1 4.8c-.2 1-.1 2.3 0 3.2h.1c.1 0 1.3-1.6 1.7-2.6l.6-2.1c.4.7 1.4 1.2 2.5 1.2 3 0 5-2.7 5-6.3C18.8 4.5 16.2 2 12.2 2z"/></svg>'
    };
    var soc = [['ig', 'https://www.instagram.com/nilowave.studio/', 'Instagram'], ['tt', 'https://www.tiktok.com/@nilowave.studio', 'TikTok'], ['yt', 'https://www.youtube.com/@Nilowave', 'YouTube'], ['pin', 'https://www.pinterest.com/nilowave/', 'Pinterest']]
      .map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener" aria-label="Nilowave on ' + s[2] + '" title="' + s[2] + '">' + ico[s[0]] + '</a>'; }).join('');
    var stores = [['https://nilowave.gumroad.com/', 'Gumroad'], ['https://payhip.com/Nilowave', 'Payhip'], ['https://ko-fi.com/nilowave', 'Ko-fi']]
      .map(function (s) { return '<a href="' + s[0] + '" target="_blank" rel="noopener">' + s[1] + '</a>'; }).join('');
    var legal = [['https://nilowave.pages.dev/privacy/', T('الخصوصية', 'Privacy')], ['https://nilowave.pages.dev/terms/', T('الشروط', 'Terms')], ['https://nilowave.pages.dev/refunds/', T('الاسترداد', 'Refunds')], ['https://nilowave.pages.dev/cookies/', T('الكوكيز', 'Cookies')]]
      .map(function (s) { return '<a href="' + s[0] + '" target="_blank" rel="noopener">' + s[1] + '</a>'; }).join('');
    var IS_AR_PAGE = (document.documentElement.getAttribute('lang') || '').indexOf('ar') === 0 || location.pathname.indexOf('/ar/') === 0;
    var ALT_URL = IS_AR_PAGE ? 'https://nilowave.pages.dev/nilo-cars/' : 'https://nilowave.pages.dev/ar/nilo-cars/';
    var ALT_LANG = IS_AR_PAGE ? 'en' : 'ar';
    var ALT_LABEL = IS_AR_PAGE ? 'English version' : 'النسخة العربية';
    return '<div class="af-social" aria-label="Nilowave on social media">' + soc + '</div>'
      + '<div class="af-stores" aria-label="Nilowave stores">' + stores + '</div>'
      + '<p class="af-copy">' + T('© 2026 نايلو ويف · استوديو منتجات رقمية', '© 2026 Nilowave · A digital products studio') + '</p>'
      + '<p class="af-operator">' + T('نايلو ويف استوديو مستقل يديره محمد عبد الرحيم، القاهرة، مصر', 'Nilowave is an independent studio operated by Mohamed AbdelRaheem, Cairo, Egypt') + ' · <a href="mailto:nilowave.studio@outlook.com">nilowave.studio@outlook.com</a></p>'
      + '<p style="margin:14px 0 0;font-size:13px"><a href="' + ALT_URL + '" hreflang="' + ALT_LANG + '" style="color:#C9A24B;text-decoration:underline">' + ALT_LABEL + '</a></p>'
      + '<nav class="af-policy" aria-label="' + T('قانوني', 'Legal') + '">' + legal + '</nav>';
  }
  function footHtml() {
    return '<footer class="afoot noprint"><div class="af-art" aria-hidden="true"><svg viewBox="0 0 1440 160" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="af-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e8c876" stop-opacity=".8"/><stop offset=".45" stop-color="#c9a24b" stop-opacity=".3"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient></defs><circle cx="720" cy="96" r="70" fill="url(#af-glow)"/><circle cx="720" cy="96" r="24" fill="#c9a24b"/><path d="M0 104C180 78 300 128 480 106S780 80 960 104S1260 130 1440 100V160H0Z" fill="#3f7d8c" opacity=".26"/><path d="M0 122C160 100 320 140 500 122S820 98 1000 120S1300 142 1440 118V160H0Z" fill="#3f7d8c" opacity=".45"/><path d="M0 138C200 118 360 152 560 138S900 116 1100 136S1340 152 1440 134V160H0Z" fill="#c9a24b" opacity=".32"/><path d="M0 150C220 134 420 162 640 152S1000 132 1200 150S1380 160 1440 148V160H0Z" fill="#0b1220"/></svg></div><div class="af-body"><span class="af-brand">' + niloMini('car', 26) + '<b>Nilo Cars</b></span><p class="af-tag">' + L('من أرض النيل إلى العالم', 'From the land of the Nile to the world') + '</p><p class="af-by">' + L('من', 'by') + ' <a href="https://nilowave.pages.dev/' + (st.lang === 'ar' ? 'ar/studio/' : 'studio/') + '" target="_blank" rel="noopener">Nilowave Studio</a> · v' + V + '</p>'+niloFooterRows(st.lang === 'ar')+'</div></footer>';
  }
  function updCard() {
    var log = (window.NILO_UPDATES || []).map(function (e) { return '<div class="upd-v"><b>v' + e.v + '</b> <small class="meta">' + e.date + '</small><ul class="steps">' + e[st.lang].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }).join('');
    return '<section class="card noprint updc"><div class="card-h"><h2 style="margin:0">' + L('التحديثات', 'Updates') + '</h2><span class="chip gold">v' + V + '</span></div><div id="upd-status" class="upd" ' + (updState ? '' : 'hidden') + '></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn ghost sm" id="upd-chk" type="button">' + L('تحقق من التحديثات', 'Check for updates') + '</button><button class="btn sm" id="upd-now" type="button" hidden>' + L('حدّث الآن', 'Update now') + '</button></div>' +
      '<details class="updlog"><summary>' + L('ما الجديد', "What's new") + '</summary>' + log + '</details></section>';
  }
  function setUpd(s) {
    updState = s; var el = document.getElementById('upd-status'); if (!el) return;
    el.hidden = false; var now = document.getElementById('upd-now'); if (now) now.hidden = s !== 'available';
    var chk = document.getElementById('upd-chk'); if (chk) chk.disabled = s === 'checking' || s === 'updating';
    var m = { checking: [L('جارٍ التحقق...', 'Checking...'), '…'], latest: [L('أنت على أحدث إصدار', 'You are on the latest version'), '✓'], available: [L('يوجد إصدار جديد', 'A new version is available'), '●'], updating: [L('جارٍ التحديث...', 'Updating...'), '…'], error: [L('تعذر التحقق. افتح التطبيق مع اتصال بالإنترنت.', 'Could not check. Open the app while online.'), '!'] }[s] || ['', ''];
    el.className = 'upd ' + s; el.innerHTML = '<span>' + m[1] + '</span> ' + m[0];
  }
  function applyUpdate() {
    setUpd('updating');
    if (!('serviceWorker' in navigator)) { location.reload(); return; }
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (reg && reg.waiting) { refreshing = true; reg.waiting.postMessage('SKIP_WAITING'); setTimeout(function () { location.reload(); }, 6000); } else location.reload();
    }).catch(function () { location.reload(); });
  }
  function updBanner() {
    setUpd('available');
    if (document.getElementById('upd-banner')) return;
    document.body.classList.add('has-upd-banner');
    var b = document.createElement('div'); b.id = 'upd-banner'; b.className = 'banner above-nav';
    b.innerHTML = '<span>' + L('يوجد إصدار جديد من التطبيق', 'A new version is available') + '</span><button class="btn sm" type="button">' + L('حدّث الآن', 'Update now') + '</button>';
    document.body.appendChild(b); b.querySelector('button').onclick = applyUpdate;
  }
  function watchReg(reg) {
    if (!reg) return; if (reg.waiting && navigator.serviceWorker.controller) updBanner();
    reg.addEventListener('updatefound', function () { var w = reg.installing; if (!w) return; w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) updBanner(); }); });
  }
  function checkUpdates() {
    if (!('serviceWorker' in navigator)) { setUpd('error'); return; }
    setUpd('checking');
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) { setUpd('error'); return; }
      return reg.update().then(function () { setTimeout(function () { if (reg.waiting) updBanner(); else if (reg.installing) { } else setUpd('latest'); }, 1500); });
    }).catch(function () { setUpd('error'); });
  }
  function showSteps() {
    var ks = isIOS() ? [L('اضغط زر المشاركة في سفاري', 'Tap the Share button in Safari'), L('اختر «إضافة إلى الشاشة الرئيسية»', 'Choose "Add to Home Screen"'), L('اضغط «إضافة» وافتح Nilo Cars من الشاشة الرئيسية', 'Tap "Add" and open Nilo Cars from your home screen')] :
      [L('افتح قائمة المتصفح (⋮)', 'Open the browser menu (⋮)'), L('اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»', 'Choose "Install app" or "Add to Home screen"'), L('أكّد ثم افتح Nilo Cars من شاشتك الرئيسية', 'Confirm, then open Nilo Cars from your home screen')];
    var m = document.createElement('div'); m.className = 'modal'; m.innerHTML = '<div class="mbox"><h3>' + L('طريقة التثبيت', 'How to install') + '</h3><ol class="steps">' + ks.map(function (k) { return '<li>' + k + '</li>'; }).join('') + '</ol><button class="btn" type="button">' + L('تم', 'Got it') + '</button></div>';
    document.body.appendChild(m); m.querySelector('button').onclick = function () { m.remove(); };
  }
  function closeBanner() {
    var b = document.getElementById('install-banner');
    if (b) b.remove();
    document.body.classList.remove('has-install-banner');
  }
  function installNow() {
    var ib = document.getElementById('install-banner');
    if (deferred) { var d = deferred; deferred = null; d.prompt(); if (d.userChoice) d.userChoice.then(function (r) { if (r && r.outcome === 'accepted') closeBanner(); }); return; }
    if (ib) closeBanner(); showSteps();
  }
  function installBanner() {
    if (standalone() || document.getElementById('install-banner')) return;
    try {
      if (localStorage.getItem('nilo-cars-install-dismissed') === '1') return;
      /* show the banner once per device only: it is a one-time hint, not a permanent bar */
      if (localStorage.getItem('nilo-cars-install-seen') === '1') return;
      localStorage.setItem('nilo-cars-install-seen', '1');
    } catch (e) {}
    var b = document.createElement('div'); b.id = 'install-banner'; b.className = 'banner above-nav';
    b.innerHTML = '<span>' + L('ثبّت Nilo Cars على جهازك ليعمل دون إنترنت', 'Install Nilo Cars on your device to use it offline') + '</span><span class="row" style="margin:0"><button class="btn sm" data-i type="button">' + L('تثبيت', 'Install') + '</button><button class="btn ghost sm" data-x type="button">' + L('لاحقًا', 'Later') + '</button></span>';
    document.body.appendChild(b);
    /* one install button at a time: the header button steps aside while the banner is up */
    document.body.classList.add('has-install-banner');
    b.querySelector('[data-i]').onclick = installNow;
    b.querySelector('[data-x]').onclick = function () { try { localStorage.setItem('nilo-cars-install-dismissed', '1'); } catch (e) {} closeBanner(); };
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; installBanner(); });
  addEventListener('appinstalled', function () { deferred = null; closeBanner(); var i = document.getElementById('ib'); if (i) i.remove(); });

  /* ---------- generic form modal ---------- */
  function form(title, fields, vals, onSave, onChange) {
    var m = document.createElement('div'); m.className = 'modal';
    var h = '<div class="mbox"><h3>' + esc(title) + '</h3>';
    fields.forEach(function (f) {
      var v = vals[f.k] == null ? '' : vals[f.k];
      if (f.t === 'check') h += '<label class="chkrow" style="border:0"><input type="checkbox" id="f_' + f.k + '"' + (v ? ' checked' : '') + '><span>' + esc(f.l) + '</span></label>';
      else {
        h += '<label class="l" for="f_' + f.k + '">' + esc(f.l) + '</label>';
        if (f.t === 'select') h += '<select class="sel" id="f_' + f.k + '">' + f.o.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>';
        else if (f.t === 'textarea') h += '<textarea class="fld" id="f_' + f.k + '" rows="2">' + esc(v) + '</textarea>';
        else h += '<input class="fld" id="f_' + f.k + '" type="' + (f.t || 'text') + '"' + (f.t === 'number' ? ' inputmode="decimal" step="any" min="0"' : '') + ' value="' + esc(v) + '"' + (f.ph ? ' placeholder="' + esc(f.ph) + '"' : '') + ' dir="auto">';
      }
    });
    h += '<div class="row"><button class="btn" id="f_ok" type="button">' + L('حفظ', 'Save') + '</button><button class="btn ghost" id="f_no" type="button">' + L('إلغاء', 'Cancel') + '</button></div></div>';
    m.innerHTML = h; document.body.appendChild(m);
    function get() { var o = {}; fields.forEach(function (f) { var e = m.querySelector('#f_' + f.k); o[f.k] = f.t === 'check' ? e.checked : e.value.trim(); }); return o; }
    m.querySelector('#f_no').onclick = function () { m.remove(); };
    m.querySelector('#f_ok').onclick = function () { var o = get(); var err = onSave(o); if (err) { toast(err); return; } m.remove(); save(); render(); };
    if (onChange) fields.forEach(function (f) { var e = m.querySelector('#f_' + f.k); if (e) e.onchange = function () { onChange(f.k, m); }; });
    var first = m.querySelector('input,select'); if (first && !vals._nofocus) { try { first.focus(); } catch (e) {} }
  }
  function nn(v) { var x = parseFloat(String(v).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(',', '.')); return isFinite(x) && x >= 0 ? x : 0; }
  var REQ = function () { return L('أكمل الحقول المطلوبة', 'Fill the required fields'); };

  /* ---------- collections ---------- */
  var COLL = {
    svc: { arr: 'svc', title: function () { return L('صيانة', 'Service'); },
      fields: function () { return [{ k: 'type', l: L('نوع الصيانة', 'Service type'), t: 'select', o: NC_SERVICES.map(function (s) { return [s[0], st.lang === 'ar' ? s[1] : s[2]]; }) }, { k: 'date', l: L('التاريخ', 'Date'), t: 'date' }, { k: 'km', l: L('قراءة العداد (كم)', 'Odometer (km)'), t: 'number' }, { k: 'cost', l: L('التكلفة', 'Cost'), t: 'number' }].concat(drvField()).concat([{ k: 'intKm', l: L('التكرار كل (كم)، اتركه فارغًا إن لم يلزم', 'Repeat every (km), blank if none'), t: 'number' }, { k: 'intMo', l: L('التكرار كل (شهر)، اتركه فارغًا إن لم يلزم', 'Repeat every (months), blank if none'), t: 'number' }, { k: 'note', l: L('ملاحظة', 'Note'), t: 'text' }]); },
      defaults: function () { var c = car(); return { type: 'oil', date: today(), km: c ? odo(c) || '' : '', intKm: 7000, intMo: 6 }; },
      pre: function (o) { o.nextKm = o.km && o.intKm ? Number(o.km) + Number(o.intKm) : ''; o.nextDate = o.date && o.intMo ? addMonths(o.date, Number(o.intMo)) : ''; },
      ok: function (o) { return !!o.date; },
      onChange: function (k, m) { if (k !== 'type') return; var s = NC_SERVICES.filter(function (x) { return x[0] === m.querySelector('#f_type').value; })[0]; m.querySelector('#f_intKm').value = s[3] || ''; m.querySelector('#f_intMo').value = s[4] || ''; } },
    fuel: { arr: 'fuel', title: function () { return L('تعبئة وقود', 'Fuel fill-up'); },
      fields: function () { return [{ k: 'date', l: L('التاريخ', 'Date'), t: 'date' }, { k: 'km', l: L('قراءة العداد (كم)', 'Odometer (km)'), t: 'number' }, { k: 'l', l: L('اللترات', 'Litres'), t: 'number' }, { k: 'cost', l: L('إجمالي المبلغ', 'Total cost'), t: 'number' }, { k: 'full', l: L('تم ملء الخزان بالكامل', 'Tank filled to full'), t: 'check' }].concat(drvField()); },
      defaults: function () { return { date: today(), full: true }; }, ok: function (o) { return !!o.date && nn(o.l) > 0; } },
    exp: { arr: 'exp', title: function () { return L('مصروف', 'Expense'); },
      fields: function () { return [{ k: 'date', l: L('التاريخ', 'Date'), t: 'date' }, { k: 'cat', l: L('النوع', 'Category'), t: 'select', o: NC_EXP_CATS.map(function (s) { return [s[0], st.lang === 'ar' ? s[1] : s[2]]; }) }, { k: 'amt', l: L('المبلغ', 'Amount'), t: 'number' }, { k: 'note', l: L('ملاحظة', 'Note'), t: 'text' }]; },
      defaults: function () { return { date: today(), cat: 'park' }; }, ok: function (o) { return !!o.date && nn(o.amt) > 0; } },
    docs: { arr: 'docs', title: function () { return L('مستند', 'Document'); },
      fields: function () { return [{ k: 'type', l: L('نوع المستند', 'Type'), t: 'select', o: NC_DOC_TYPES.map(function (s) { return [s[0], st.lang === 'ar' ? s[1] : s[2]]; }) }, { k: 'exp', l: L('تاريخ الانتهاء', 'Expiry date'), t: 'date' }, { k: 'note', l: L('ملاحظة أو رقم', 'Note or number'), t: 'text' }]; },
      defaults: function () { return { type: 'cl' }; }, ok: function (o) { return !!o.exp; } },
    shops: { arr: 'shops', title: function () { return L('ورشة', 'Workshop entry'); },
      fields: function () { return [{ k: 'name', l: L('اسم الورشة', 'Workshop name'), t: 'text' }, { k: 'phone', l: L('الهاتف', 'Phone'), t: 'tel' }, { k: 'kind', l: L('النوع', 'Type'), t: 'select', o: [['done', L('عمل تم', 'Work done')], ['quote', L('عرض سعر', 'Quote')]] }, { k: 'date', l: L('التاريخ', 'Date'), t: 'date' }, { k: 'work', l: L('العمل المطلوب', 'Work'), t: 'text' }, { k: 'price', l: L('السعر', 'Price'), t: 'number' }, { k: 'rating', l: L('التقييم من ١ إلى ٥ (للأعمال المنجزة)', 'Rating 1 to 5 (for work done)'), t: 'number' }, { k: 'note', l: L('ملاحظة', 'Note'), t: 'text' }]; },
      defaults: function () { return { date: today(), kind: 'done' }; }, ok: function (o) { return !!o.name && !!o.date && nn(o.price) > 0 && (!o.rating || (nn(o.rating) >= 1 && nn(o.rating) <= 5)); } },
    trips: { arr: 'trips', title: function () { return L('رحلة', 'Trip'); },
      fields: function () { return [{ k: 'date', l: L('التاريخ', 'Date'), t: 'date' }, { k: 'from', l: L('من', 'From'), t: 'text' }, { k: 'to', l: L('إلى', 'To'), t: 'text' }, { k: 'startKm', l: L('عداد البداية', 'Start odometer'), t: 'number' }, { k: 'endKm', l: L('عداد النهاية', 'End odometer'), t: 'number' }, { k: 'purpose', l: L('الغرض', 'Purpose'), t: 'select', o: [['work', L('عمل', 'Work')], ['personal', L('شخصي', 'Personal')], ['travel', L('سفر', 'Travel')]] }].concat(drvField()); },
      defaults: function () { var c = car(); return { date: today(), startKm: c ? odo(c) || '' : '', purpose: 'personal' }; }, ok: function (o) { return !!o.date && nn(o.endKm) > nn(o.startKm); } }
  };
  function openColl(key, id) {
    var cf = COLL[key], c = car(); if (!c) { toast(L('أضف سيارة أولًا', 'Add a car first')); location.hash = '#/garage'; return; }
    var rec = id ? st[cf.arr].filter(function (x) { return x.id === id; })[0] : null, vals = rec ? JSON.parse(JSON.stringify(rec)) : cf.defaults();
    form((rec ? L('تعديل ', 'Edit ') : L('إضافة ', 'Add ')) + cf.title(), cf.fields(), vals, function (o) {
      if (!cf.ok(o)) return REQ();
      var r = rec || { id: uid(), car: c.id }; for (var k in o) r[k] = o[k];
      if (cf.pre) cf.pre(r); if (!rec) st[cf.arr].push(r); toast(L('تم الحفظ', 'Saved'));
    }, cf.onChange);
  }
  function delColl(key, id) {
    if (!confirm(L('حذف هذا السجل؟', 'Delete this record?'))) return;
    st[COLL[key].arr] = st[COLL[key].arr].filter(function (x) { return x.id !== id; }); save(); render(); toast(L('تم الحذف', 'Deleted'));
  }
  function openCar(id) {
    var rec = id ? st.cars.filter(function (x) { return x.id === id; })[0] : null;
    form(rec ? L('تعديل السيارة', 'Edit car') : L('إضافة سيارة', 'Add a car'), [{ k: 'name', l: L('اسم السيارة (مثال: تويوتا كورولا)', 'Car name (e.g. Toyota Corolla)'), t: 'text' }, { k: 'plate', l: L('رقم اللوحة', 'Plate number'), t: 'text' }, { k: 'year', l: L('سنة الصنع', 'Year'), t: 'number' }, { k: 'odo', l: L('قراءة العداد الحالية (كم)', 'Current odometer (km)'), t: 'number' }], rec ? JSON.parse(JSON.stringify(rec)) : {}, function (o) {
      if (!o.name) return REQ(); var r = rec || { id: uid() }; r.name = o.name; r.plate = o.plate; r.year = o.year; r.odo = o.odo ? nn(o.odo) : '';
      if (!rec) { st.cars.push(r); st.cur = r.id; } toast(L('تم الحفظ', 'Saved'));
    });
  }
  function delCar(id) {
    if (!confirm(L('حذف السيارة وكل سجلاتها؟', 'Delete this car and all its records?'))) return;
    st.cars = st.cars.filter(function (c) { return c.id !== id; });
    ['svc', 'fuel', 'exp', 'docs', 'trips'].forEach(function (k) { st[k] = st[k].filter(function (x) { return x.car !== id; }); });
    if (st.cur === id) st.cur = st.cars[0] ? st.cars[0].id : ''; save(); render();
  }

  /* ---------- views ---------- */
  function heroCar() {
    /* SMIL animation inside the SVG (no CSS filter or transform animation on SVG parts): stays visible on iOS Safari and Android WebViews. */
    var mo = true; try { mo = !matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    var an = function (x) { return mo ? x : ''; };
    var wheel = function (cx) { return '<g>' + an('<animateTransform attributeName="transform" type="rotate" from="0 ' + cx + ' 66" to="360 ' + cx + ' 66" dur="0.7s" repeatCount="indefinite"/>') + '<circle cx="' + cx + '" cy="66" r="11" fill="#0B1220" stroke="#C9A24B" stroke-width="3"/><path d="M' + cx + ' 56v20M' + (cx - 10) + ' 66h20M' + (cx - 7) + ' 59l14 14M' + (cx + 7) + ' 59l-14 14" stroke="#C9A24B" stroke-width="1.6" opacity=".8"/></g>'; };
    var spd = function (x1, x2, y, d) { return '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="#C9A24B" stroke-width="2" stroke-linecap="round" opacity="' + .5 + '">' + an('<animateTransform attributeName="transform" type="translate" values="14 0;-22 0" dur="1.1s" begin="' + d + 's" repeatCount="indefinite"/>') + '</line>'; };
    var body = 'M32 66C26 66 24 62 25 57L28 50C30 47 34 46 40 45L84 40C96 31 112 27 128 27L150 28C164 30 178 38 192 42L214 47C224 49 230 54 230 60V64C230 66 228 66 226 66';
    return '<div class="nc-stage" aria-hidden="true"><div class="nc-glow"></div><svg class="nc-car" viewBox="0 0 240 92" fill="none"><defs><linearGradient id="ncg" x1="0" x2="1"><stop offset="0" stop-color="#e8d5a3"/><stop offset=".55" stop-color="#C9A24B"/><stop offset="1" stop-color="#a8863c"/></linearGradient><linearGradient id="ncb" x1="0" x2="1"><stop offset="0" stop-color="#C9A24B" stop-opacity="0"/><stop offset="1" stop-color="#e8d5a3" stop-opacity=".75"/></linearGradient></defs>' +
      spd(40, 14, 34, 0) + spd(34, 4, 46, 0.35) + spd(42, 20, 58, 0.7) +
      '<g>' + an('<animateTransform attributeName="transform" type="translate" values="0 0;0 -1.6;0 0" dur="1.2s" repeatCount="indefinite"/>') +
      '<path d="M228 50L240 40V68L228 58z" fill="url(#ncb)">' + "" + '</path>' +
      '<path d="' + body + '" stroke="#C9A24B" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity=".22">' + "" + '</path>' +
      '<path d="' + body + '" stroke="url(#ncg)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="rgba(201,162,75,.14)"/>' +
      '<path d="M92 41C102 34 114 31 126 31L146 32C156 34 164 38 172 42z" fill="rgba(11,18,32,.85)" stroke="#C9A24B" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M30 46L25 39H46" stroke="#C9A24B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M212 49L226 53" stroke="#fff6d6" stroke-width="4" stroke-linecap="round"/><path d="M27 52L31 49" stroke="#e07a6a" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M96 54L196 51" stroke="#C9A24B" stroke-width="2" stroke-linecap="round" opacity=".5"/><path d="M100 66H156" stroke="#C9A24B" stroke-width="3" stroke-linecap="round" opacity=".5"/>' + wheel(66) + wheel(186) + '</g></svg></div>';
  }
  function lkRows(blank) {
    var tool = '<a class="lk" href="https://nilowave.pages.dev/tools/hieroglyph-name"' + (blank ? ' target="_blank" rel="noopener"' : '') + '><span class="tile-ic">' + ic('glyph', 20) + '</span><b>' + L('اكتب اسمك بالهيروغليفي', 'Write your name in hieroglyphs') + '</b><span class="lk-go" aria-hidden="true">›</span></a>';
    var map = '<a class="lk" href="https://nilowave.pages.dev/' + (st.lang === 'ar' ? 'ar/tools/egypt-map/' : 'tools/egypt-map/en/') + '"' + (blank ? ' target="_blank" rel="noopener"' : '') + '><span class="tile-ic">' + ic('globe', 20) + '</span><b>' + L('مصر عبر العصور', 'Egypt Through the Ages') + '</b><span class="lk-go" aria-hidden="true">›</span></a>';
    return '<div class="lkl">' + tool + map + LINKS.map(function (x) { return '<a class="lk" href="' + x[1] + '"' + (blank ? ' target="_blank" rel="noopener"' : '') + '><span class="tile-ic">' + ic(x[2], 20) + '</span><b>' + x[0] + '</b><span class="lk-go" aria-hidden="true">›</span></a>'; }).join('') + '</div>';
  }
  function heroRoad() { return '<div class="nc-road" aria-hidden="true"><div class="nc-lane"></div></div>'; }
  function noCar() {
    return '<section class="card"><div style="text-align:center;padding:10px 0">' + ic('car', 44) + '<h2 style="margin:10px 0 4px">' + L('ابدأ بإضافة سيارتك', 'Start by adding your car') + '</h2><p class="meta">' + L('كل بياناتك تبقى على هذا الجهاز فقط.', 'All your data stays on this device only.') + '</p><button class="btn" data-act="car-add" type="button">' + L('إضافة سيارة', 'Add a car') + '</button></div></section>';
  }
  function carPick() {
    if (st.cars.length < 2) return '';
    return '<select class="sel noprint" id="carsel" aria-label="Car">' + st.cars.map(function (c) { return '<option value="' + c.id + '"' + (car() && car().id === c.id ? ' selected' : '') + '>' + esc(c.name) + (c.plate ? ' · ' + esc(c.plate) : '') + '</option>'; }).join('') + '</select>';
  }
  function alertCard(list) {
    if (!list.length) return '<section class="card"><p class="meta" style="margin:0">' + ic('check', 18) + ' ' + L('لا توجد تنبيهات الآن. كل شيء في موعده.', 'No alerts right now. Everything is on schedule.') + '</p></section>';
    return '<section class="card alertc"><div class="card-h"><h2 style="margin:0">' + ic('bell', 20) + ' ' + L('تنبيهات', 'Alerts') + '</h2><span class="chip gold">' + num(list.length) + '</span></div>' + list.map(function (a) {
      return '<div class="li lt-' + a.lvl + '"><div class="g"><b>' + esc(a.txt) + '</b><small>' + esc(a.car.name) + '</small></div><span class="tag ' + a.lvl + '">' + (a.lvl === 'red' ? L('عاجل', 'Urgent') : L('قريبًا', 'Soon')) + '</span></div>';
    }).join('') + '</section>';
  }
  function home() {
    var c = car(), h = '<section class="nc-hero"><div class="eyebrow">Nilo Cars</div>' + heroCar() + '<h1 class="nh-title">' + L('سيارتك تحت السيطرة', 'Your car, under control') + '</h1><p class="nh-tag" style="padding-bottom:16px">' + L('صيانة ووقود ومصروفات ومستندات في تطبيق واحد يعمل دون إنترنت.', 'Maintenance, fuel, expenses and documents in one offline app.') + '</p>' + heroRoad() + '</section>';
    if (!c) return shell(h + noCar(), '');
    var f = fuelStats(c), T = totals(c);
    h += carPick() + '<section class="card"><div class="card-h"><div><h2 style="margin:0">' + esc(c.name) + '</h2><small class="meta">' + (c.plate ? esc(c.plate) + ' · ' : '') + (c.year ? num(c.year) + ' · ' : '') + fmt(odo(c)) + KM() + '</small></div><button class="btn ghost sm" data-act="odo" type="button">' + L('تحديث العداد', 'Update km') + '</button></div>' +
      '<div class="stats3"><div class="stat"><b>' + (f.avg ? fmt(f.avg, 1) : '—') + '</b><span>L/100km</span></div><div class="stat"><b>' + (T.perKm ? fmt(T.perKm, 2) : '—') + '</b><span>' + L('تكلفة الكيلومتر', 'cost per km') + '</span></div><div class="stat"><b>' + fmt(T.all) + '</b><span>' + L('إجمالي الإنفاق', 'total spent') + '</span></div></div></section>';
    var hsH = healthScore(c); h += '<a class="card cont" href="#/insights"><div class="cont-t"><div class="eyebrow">' + L('لوحة المؤشرات', 'Dashboard') + '</div><h3>' + L('درجة الصحة ', 'Health score ') + num(hsH.score) + ' / ' + num(100) + '</h3><small class="meta">' + L('رسوم الإنفاق والتقويم والميزانية', 'Charts, calendar and budgets') + '</small></div><span class="pbtn">' + ic('chart', 24) + '</span></a>';
    h += alertCard(alerts());
    var tiles = [['go:emergency', 'alert', L('طوارئ', 'Emergency')], ['add:svc', 'wrench', L('إضافة صيانة', 'Add service')], ['add:fuel', 'fuel', L('إضافة وقود', 'Add fuel')], ['add:exp', 'wallet', L('إضافة مصروف', 'Add expense')], ['add:docs', 'doc', L('إضافة مستند', 'Add document')], ['add:trips', 'route', L('تسجيل رحلة', 'Log a trip')], ['go:report', 'down', L('التقرير', 'Report')]];
    h += '<h2 class="sec">' + L('إضافة سريعة', 'Quick add') + '</h2><div class="tiles">' + tiles.map(function (x) { return '<a class="tile" href="#/" data-act="' + x[0] + '"><span class="tile-ic">' + ic(x[1], 22) + '</span><b>' + x[2] + '</b></a>'; }).join('') + '</div>';
    var up = dueList(c).filter(function (d) { return !d.lvl; }).slice(0, 4);
    if (up.length) h += '<section class="card"><h2>' + L('الصيانة القادمة', 'Upcoming service') + '</h2>' + up.map(function (d) { return '<div class="li"><div class="g"><b>' + typeName(NC_SERVICES, d.item.type) + '</b><small>' + (d.item.nextKm ? L('عند ', 'at ') + fmt(d.item.nextKm) + KM() : '') + (d.item.nextKm && d.item.nextDate ? ' · ' : '') + (d.item.nextDate ? num(d.item.nextDate) : '') + '</small></div></div>'; }).join('') + '</section>';
    return shell(h, '');
  }
  function liRow(key, x, title, sub, tag) {
    return '<div class="li"><div class="g"><b>' + title + '</b><small>' + sub + '</small></div>' + (tag || '') + '<button class="ib" data-act="edit:' + key + ':' + x.id + '" aria-label="Edit" type="button">✎</button><button class="ib" data-act="del:' + key + ':' + x.id + '" aria-label="Delete" type="button">✕</button></div>';
  }
  function logView(tab) {
    var c = car(); tab = tab || 'svc';
    var tabs = [['svc', L('صيانة', 'Service')], ['fuel', L('وقود', 'Fuel')], ['exp', L('مصروفات', 'Expenses')], ['trips', L('رحلات', 'Trips')]];
    var h = '<h1 class="pg">' + L('السجل', 'Log') + '</h1>' + carPick() + '<div class="tabs2">' + tabs.map(function (x) { return '<a href="#/log/' + x[0] + '" class="' + (tab === x[0] ? 'on' : '') + '">' + x[1] + '</a>'; }).join('') + '</div>';
    if (!c) return shell(h + noCar(), 'log');
    h += '<button class="btn" data-act="add:' + tab + '" type="button" style="width:100%;margin-bottom:10px">+ ' + L('إضافة', 'Add') + '</button><section class="card">';
    var rows = mine(st[COLL[tab].arr]).sort(byDate), body = '';
    if (tab === 'svc') {
      var due = dueList(c); if (due.length) body += '<h3>' + L('المواعيد القادمة', 'Next due') + '</h3>' + due.map(function (d) { return '<div class="li"><div class="g"><b>' + typeName(NC_SERVICES, d.item.type) + '</b><small>' + (d.item.nextKm ? fmt(d.item.nextKm) + KM() : '') + (d.item.nextKm && d.item.nextDate ? ' · ' : '') + (d.item.nextDate ? num(d.item.nextDate) : '') + '</small></div>' + (d.lvl ? '<span class="tag ' + d.lvl + '">' + (d.lvl === 'red' ? L('متأخر', 'Overdue') : L('قريبًا', 'Soon')) + '</span>' : '<span class="tag green">' + L('في الموعد', 'OK') + '</span>') + '</div>'; }).join('') + '<h3 style="margin-top:14px">' + L('السجل', 'History') + '</h3>';
      body += rows.map(function (x) { return liRow('svc', x, typeName(NC_SERVICES, x.type), num(x.date) + (x.km ? ' · ' + fmt(x.km) + KM() : '') + (x.note ? ' · ' + esc(x.note) : ''), '<span class="meta">' + (x.cost ? money(x.cost) : '') + '</span>'); }).join('');
    } else if (tab === 'fuel') {
      var f = fuelStats(c); body += '<div class="stats3"><div class="stat"><b>' + (f.avg ? fmt(f.avg, 1) : '—') + '</b><span>' + L('متوسط L/100km', 'avg L/100km') + '</span></div><div class="stat"><b>' + (f.last ? fmt(f.last, 1) : '—') + '</b><span>' + L('آخر تعبئة', 'last fill') + '</span></div><div class="stat"><b>' + fmt(f.litres) + '</b><span>' + L('لترات', 'litres') + '</span></div></div>' + (f.avg ? '' : '<p class="meta ph">' + L('يظهر الاستهلاك بعد تعبئتين كاملتين للخزان على الأقل.', 'Consumption appears after at least two full-tank fills.') + '</p>');
      body += rows.map(function (x) { return liRow('fuel', x, fmt(x.l, 1) + ' L' + (x.full ? '' : ' · ' + L('جزئية', 'partial')), num(x.date) + (x.km ? ' · ' + fmt(x.km) + KM() : ''), '<span class="meta">' + (x.cost ? money(x.cost) : '') + '</span>'); }).join('');
    } else if (tab === 'exp') {
      body += rows.map(function (x) { return liRow('exp', x, typeName(NC_EXP_CATS, x.cat), num(x.date) + (x.note ? ' · ' + esc(x.note) : ''), '<span class="meta">' + money(x.amt) + '</span>'); }).join('');
    } else {
      var tk = 0; rows.forEach(function (x) { tk += nn(x.endKm) - nn(x.startKm); });
      body += '<p class="meta">' + L('إجمالي الرحلات: ', 'Total trips: ') + fmt(tk) + KM() + '</p>' + rows.map(function (x) { return liRow('trips', x, esc(x.from || '—') + ' ← ' + esc(x.to || '—'), num(x.date) + ' · ' + { work: L('عمل', 'Work'), personal: L('شخصي', 'Personal'), travel: L('سفر', 'Travel') }[x.purpose], '<span class="meta">' + fmt(nn(x.endKm) - nn(x.startKm)) + KM() + '</span>'); }).join('');
    }
    h += (rows.length ? body : '<p class="meta">' + L('لا توجد سجلات بعد.', 'No records yet.') + '</p>') + '</section>';
    return shell(h, 'log');
  }
  function docsView() {
    var c = car(), h = '<h1 class="pg">' + L('المستندات والتجديدات', 'Documents and renewals') + '</h1>' + carPick();
    if (!c) return shell(h + noCar(), 'docs');
    h += '<button class="btn" data-act="add:docs" type="button" style="width:100%;margin-bottom:10px">+ ' + L('إضافة مستند', 'Add document') + '</button><section class="card">';
    var dl = docList(c);
    h += dl.length ? dl.map(function (d) { return liRow('docs', d.item, typeName(NC_DOC_TYPES, d.item.type), num(d.item.exp) + (d.item.note ? ' · ' + esc(d.item.note) : ''), '<span class="tag ' + (d.lvl || 'green') + '">' + (d.dd < 0 ? L('منتهي', 'Expired') : d.dd === 0 ? L('ينتهي اليوم', 'Today') : num(d.dd) + L(' يوم', ' d')) + '</span>'); }).join('') : '<p class="meta">' + L('أضف رخصة القيادة ورخصة السيارة والتأمين لتصلك تنبيهات قبل الانتهاء بـ ٣٠ يومًا.', 'Add your driving licence, car licence and insurance to get alerts 30 days before expiry.') + '</p>';
    return shell(h + '</section>', 'docs');
  }
  function toolsView() {
    var T = [['calc', 'calc', L('حاسبة تكلفة الامتلاك', 'Cost of ownership')], ['cmp', 'scale', L('مقارنة سيارتين', 'Compare two cars')], ['buy', 'check', L('قائمة فحص الشراء', 'Buying checklist')], ['sell', 'tag', L('قائمة تجهيز البيع', 'Selling checklist')], ['lights', 'alert', L('لمبات التحذير', 'Warning lights')], ['insights', 'chart', L('لوحة المؤشرات', 'Dashboard')], ['shops', 'tag', L('سجل الورش وعروض الأسعار', 'Workshops and quotes')], ['resale', 'scale', L('تقدير سعر إعادة البيع', 'Resale estimate')], ['finance', 'calc', L('حاسبة الأقساط', 'Finance calculator')], ['tripplan', 'route', L('مخطط الرحلة', 'Trip planner')], ['emergency', 'alert', L('وضع الطوارئ', 'Emergency mode')], ['album', 'cam', L('ألبوم الصور', 'Photo album')], ['cert', 'doc', L('كشف سجل الصيانة', 'Service history sheet')], ['fault', 'wrench', L('مساعد الأعطال', 'Fault assistant')], ['people', 'user', L('السائقون والمشاركة', 'Drivers and sharing')], ['fleet', 'car', L('الأسطول', 'Fleet')], ['eco', 'fuel', L('نقاط القيادة الاقتصادية', 'Eco driving points')], ['buyguide', 'check', L('دليل شراء مستعملة', 'Used-car guide')], ['care', 'wrench', L('العناية والصيانة', 'Care and maintenance')], ['library', 'book', L('مكتبة السيارات', 'Cars library')], ['problems', 'wrench', L('أعطال شائعة', 'Common problems')], ['report', 'down', L('التقرير', 'Report')]];
    return shell('<h1 class="pg">' + L('أدوات', 'Tools') + '</h1><div class="tiles">' + T.map(function (x) { return '<a class="tile" href="#/' + x[0] + '"><span class="tile-ic">' + ic(x[1], 22) + '</span><b>' + x[2] + '</b></a>'; }).join('') + '</div>', 'tools');
  }
  /* cost of ownership */
  function CFf() { return [['price', L('سعر الشراء', 'Purchase price')], ['resale', L('القيمة المتوقعة عند البيع', 'Expected resale value')], ['years', L('سنوات الاحتفاظ', 'Years kept')], ['kmYear', L('كم في السنة', 'km per year')], ['cons', L('الاستهلاك L/100km', 'Consumption L/100km')], ['fuelP', L('سعر لتر الوقود', 'Fuel price per litre')], ['ins', L('التأمين والرسوم سنويًا', 'Insurance and fees per year')], ['maint', L('الصيانة سنويًا', 'Maintenance per year')], ['other', L('أخرى سنويًا', 'Other per year')]]; }
  function coo(v) {
    var y = Math.max(nn(v.years), 0) || 1, dep = Math.max(nn(v.price) - nn(v.resale), 0) / y, fuel = nn(v.kmYear) * nn(v.cons) / 100 * nn(v.fuelP);
    var yr = dep + fuel + nn(v.ins) + nn(v.maint) + nn(v.other);
    return { dep: dep, fuel: fuel, yr: yr, mo: yr / 12, km: nn(v.kmYear) > 0 ? yr / nn(v.kmYear) : null, total: yr * y };
  }
  function cooRes(r) {
    return '<div class="stats3"><div class="stat"><b>' + fmt(r.yr) + '</b><span>' + L('سنويًا', 'per year') + '</span></div><div class="stat"><b>' + fmt(r.mo) + '</b><span>' + L('شهريًا', 'per month') + '</span></div><div class="stat"><b>' + (r.km === null ? '—' : fmt(r.km, 2)) + '</b><span>' + L('لكل كم', 'per km') + '</span></div></div><table class="tbl"><tr><td>' + L('الاستهلاك (الانخفاض في القيمة) سنويًا', 'Depreciation per year') + '</td><td>' + money(r.dep) + '</td></tr><tr><td>' + L('الوقود سنويًا', 'Fuel per year') + '</td><td>' + money(r.fuel) + '</td></tr><tr><td><b>' + L('إجمالي مدة الاحتفاظ', 'Total over ownership') + '</b></td><td><b>' + money(r.total) + '</b></td></tr></table>';
  }
  function cooInputs(side) {
    var v = st.calc[side];
    return CFf().map(function (f) { return '<label class="l" for="c_' + side + f[0] + '">' + f[1] + '</label><input class="fld" id="c_' + side + f[0] + '" data-c="' + side + ':' + f[0] + '" inputmode="decimal" value="' + esc(v[f[0]] || '') + '">'; }).join('');
  }
  function calcView() {
    if (!st.calc) st.calc = { a: {}, b: {} };
    var h = '<h1 class="pg">' + L('حاسبة تكلفة الامتلاك', 'Cost of ownership') + '</h1><section class="card"><p class="meta">' + L('تقدير تقريبي للتكلفة الحقيقية لامتلاك سيارة: الانخفاض في القيمة والوقود والتأمين والصيانة.', 'A rough estimate of what a car really costs: depreciation, fuel, insurance and maintenance.') + '</p>' + cooInputs('a') + '<div class="row"><button class="btn ghost sm" data-act="prefill:a" type="button">' + L('املأ الاستهلاك وسعر الوقود من سيارتي', 'Fill consumption and fuel price from my car') + '</button></div></section><section class="card" id="coo-a">' + cooRes(coo(st.calc.a)) + '</section>';
    return shell(h, 'tools');
  }
  function cmpView() {
    if (!st.calc) st.calc = { a: {}, b: {} };
    var h = '<h1 class="pg">' + L('مقارنة سيارتين', 'Compare two cars') + '</h1><p class="meta">' + L('أدخل بيانات كل سيارة وقارن التكلفة السنوية والشهرية.', 'Enter each car and compare yearly and monthly cost.') + '</p>';
    h += '<section class="card"><h2>' + L('السيارة أ', 'Car A') + '</h2>' + cooInputs('a') + '<div id="coo-a">' + cooRes(coo(st.calc.a)) + '</div></section><section class="card"><h2>' + L('السيارة ب', 'Car B') + '</h2>' + cooInputs('b') + '<div id="coo-b">' + cooRes(coo(st.calc.b)) + '</div></section><section class="card alertc" id="cmp-res">' + cmpRes() + '</section>';
    return shell(h, 'tools');
  }
  function cmpRes() {
    var a = coo(st.calc.a), b = coo(st.calc.b), d = Math.round(Math.abs(a.yr - b.yr));
    if (!a.yr && !b.yr) return '<p class="meta" style="margin:0">' + L('أدخل الأرقام لتظهر النتيجة.', 'Enter the numbers to see the result.') + '</p>';
    if (d === 0) return '<b>' + L('التكلفتان متساويتان تقريبًا.', 'Both cost about the same.') + '</b>';
    return '<b>' + (a.yr < b.yr ? L('السيارة أ أرخص', 'Car A is cheaper') : L('السيارة ب أرخص', 'Car B is cheaper')) + '</b><p class="meta" style="margin:4px 0 0">' + L('الفرق ', 'Difference ') + money(d) + L(' سنويًا، ', ' per year, ') + money(d / 12) + L(' شهريًا.', ' per month.') + '</p>';
  }
  function checkView(kind) {
    var D = kind === 'buy' ? NC_BUY : kind === 'trip' ? NC_TRIP : NC_SELL; if (!st.chk[kind]) st.chk[kind] = {}; var S = st.chk[kind], n = 0; D.forEach(function (x, i) { if (S[i]) n++; });
    var h = '<h1 class="pg">' + (kind === 'buy' ? L('قائمة فحص الشراء', 'Buying checklist') : kind === 'trip' ? L('قائمة فحص قبل الرحلة', 'Pre-trip checklist') : L('قائمة تجهيز البيع', 'Selling checklist')) + '</h1><section class="card"><div class="card-h"><b>' + num(n) + ' / ' + num(D.length) + '</b><button class="btn ghost sm" data-act="chk-reset:' + kind + '" type="button">' + L('إعادة ضبط', 'Reset') + '</button></div><div class="bar"><i style="width:' + Math.round(n / D.length * 100) + '%"></i></div>' +
      D.map(function (x, i) { return '<label class="chkrow"><input type="checkbox" data-chk="' + kind + ':' + i + '"' + (S[i] ? ' checked' : '') + '><span>' + esc(st.lang === 'ar' ? x[0] : x[1]) + '</span></label>'; }).join('') + '</section><p class="meta ph">' + L('إرشادات عامة. اعرض السيارة على فني موثوق قبل الشراء.', 'General guidance. Have a trusted mechanic inspect a car before buying.') + '</p>';
    return shell(h, 'tools');
  }
  function lightsView() {
    var h = '<h1 class="pg">' + L('لمبات التحذير', 'Warning lights') + '</h1><p class="meta">' + L('الأحمر: توقف بأمان. البرتقالي: افحص قريبًا. ارجع دائمًا لدليل سيارتك.', 'Red: stop safely. Amber: check soon. Always follow your car manual.') + '</p>';
    h += NC_LIGHTS.map(function (x) { var ar = st.lang === 'ar'; return '<section class="card lt-' + x[2] + '"><div class="card-h"><h2 style="margin:0">' + esc(ar ? x[0] : x[1]) + '</h2><span class="tag ' + x[2] + '">' + (x[2] === 'red' ? L('أحمر', 'Red') : L('برتقالي', 'Amber')) + '</span></div><p class="meta">' + esc(ar ? x[3] : x[5]) + '</p><p><b>' + L('ماذا تفعل: ', 'What to do: ') + '</b>' + esc(ar ? x[4] : x[6]) + '</p></section>'; }).join('');
    return shell(h, 'tools');
  }
  function problemsView() {
    var h = '<h1 class="pg">' + L('أعطال شائعة', 'Common problems') + '</h1><p class="meta">' + L('فحوص أولية بسيطة قبل الذهاب للورشة.', 'Simple first checks before going to a workshop.') + '</p>';
    h += NC_PROBLEMS.map(function (x) { var ar = st.lang === 'ar'; return '<section class="card"><h2>' + esc(ar ? x[0] : x[1]) + '</h2><p class="meta">' + esc(ar ? x[2] : x[3]) + '</p></section>'; }).join('');
    return shell(h, 'tools');
  }
  /* report */
  function csvRows() {
    var c = car(), R = [['Nilo Cars', c.name, c.plate || '', today()], []];
    var T = totals(c); R.push([L('ملخص', 'Summary')], [L('الصيانة', 'Service'), T.svc], [L('الوقود', 'Fuel'), T.fuel], [L('مصروفات', 'Expenses'), T.exp], [L('الإجمالي', 'Total'), T.all], []);
    R.push([L('الصيانة', 'Service')], [L('التاريخ', 'Date'), L('النوع', 'Type'), 'km', L('التكلفة', 'Cost'), L('ملاحظة', 'Note')]);
    mine(st.svc).sort(byDate).forEach(function (x) { R.push([x.date, typeName(NC_SERVICES, x.type), x.km || '', x.cost || '', x.note || '']); });
    R.push([], [L('الوقود', 'Fuel')], [L('التاريخ', 'Date'), 'km', L('لترات', 'Litres'), L('المبلغ', 'Cost'), L('كامل', 'Full')]);
    mine(st.fuel).sort(byDate).forEach(function (x) { R.push([x.date, x.km || '', x.l, x.cost || '', x.full ? 1 : 0]); });
    R.push([], [L('مصروفات', 'Expenses')], [L('التاريخ', 'Date'), L('النوع', 'Category'), L('المبلغ', 'Amount'), L('ملاحظة', 'Note')]);
    mine(st.exp).sort(byDate).forEach(function (x) { R.push([x.date, typeName(NC_EXP_CATS, x.cat), x.amt, x.note || '']); });
    R.push([], [L('المستندات', 'Documents')], [L('النوع', 'Type'), L('الانتهاء', 'Expiry'), L('ملاحظة', 'Note')]);
    mine(st.docs).forEach(function (x) { R.push([typeName(NC_DOC_TYPES, x.type), x.exp, x.note || '']); });
    R.push([], [L('الرحلات', 'Trips')], [L('التاريخ', 'Date'), L('من', 'From'), L('إلى', 'To'), 'km']);
    mine(st.trips).sort(byDate).forEach(function (x) { R.push([x.date, x.from || '', x.to || '', nn(x.endKm) - nn(x.startKm)]); });
    return R;
  }
  function download(name, type, data) { var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); }
  function exportCsv() {
    var s = csvRows().map(function (r) { return r.map(function (v) { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v) && isNaN(Number(v))) v = "'" + v; return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\r\n');
    download('nilo-cars-report.csv', 'text/csv;charset=utf-8', '\ufeff' + s); toast(L('تم حفظ ملف Excel (CSV)', 'Excel (CSV) saved'));
  }
  function tbl(head, rows) { return '<table class="tbl"><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  function reportView() {
    var c = car(), h = '<h1 class="pg">' + L('التقرير', 'Report') + '</h1>';
    if (!c) return shell(h + noCar(), 'tools');
    var T = totals(c), f = fuelStats(c);
    h += carPick() + '<div class="row noprint" style="margin:6px 0"><button class="btn" data-act="print" type="button">' + L('طباعة أو حفظ PDF', 'Print or save as PDF') + '</button><button class="btn ghost" data-act="csv" type="button">' + L('تصدير Excel (CSV)', 'Export Excel (CSV)') + '</button></div>';
    h += '<section class="card"><h2>' + esc(c.name) + (c.plate ? ' · ' + esc(c.plate) : '') + '</h2><p class="meta">' + num(today()) + ' · ' + fmt(odo(c)) + KM() + ' · Nilo Cars by Nilowave Studio</p>' + tbl([L('البند', 'Item'), L('القيمة', 'Value')], [[L('الصيانة', 'Service'), money(T.svc)], [L('الوقود', 'Fuel'), money(T.fuel)], [L('مصروفات', 'Expenses'), money(T.exp)], ['<b>' + L('الإجمالي', 'Total') + '</b>', '<b>' + money(T.all) + '</b>'], [L('تكلفة الكيلومتر', 'Cost per km'), T.perKm ? fmt(T.perKm, 2) + ' ' + esc(st.money) : '—'], [L('متوسط الاستهلاك', 'Avg consumption'), f.avg ? fmt(f.avg, 1) + ' L/100km' : '—']]) + '</section>';
    var s = mine(st.svc).sort(byDate); if (s.length) h += '<section class="card"><h2>' + L('الصيانة', 'Service') + '</h2>' + tbl([L('التاريخ', 'Date'), L('النوع', 'Type'), 'km', L('التكلفة', 'Cost')], s.map(function (x) { return [num(x.date), typeName(NC_SERVICES, x.type), x.km ? fmt(x.km) : '', x.cost ? fmt(x.cost) : '']; })) + '</section>';
    var fl = mine(st.fuel).sort(byDate); if (fl.length) h += '<section class="card"><h2>' + L('الوقود', 'Fuel') + '</h2>' + tbl([L('التاريخ', 'Date'), 'km', L('لترات', 'Litres'), L('المبلغ', 'Cost')], fl.map(function (x) { return [num(x.date), x.km ? fmt(x.km) : '', fmt(x.l, 1), x.cost ? fmt(x.cost) : '']; })) + '</section>';
    var ex = mine(st.exp).sort(byDate); if (ex.length) h += '<section class="card"><h2>' + L('مصروفات', 'Expenses') + '</h2>' + tbl([L('التاريخ', 'Date'), L('النوع', 'Category'), L('المبلغ', 'Amount')], ex.map(function (x) { return [num(x.date), typeName(NC_EXP_CATS, x.cat), fmt(x.amt)]; })) + '</section>';
    var dl = docList(c); if (dl.length) h += '<section class="card"><h2>' + L('المستندات', 'Documents') + '</h2>' + tbl([L('النوع', 'Type'), L('الانتهاء', 'Expiry')], dl.map(function (d) { return [typeName(NC_DOC_TYPES, d.item.type), num(d.item.exp)]; })) + '</section>';
    return shell(h, 'tools');
  }
  /* garage, more, about */
  function garageView() {
    var h = '<h1 class="pg">' + L('سياراتي', 'My cars') + '</h1><button class="btn" data-act="car-add" type="button" style="width:100%;margin-bottom:10px">+ ' + L('إضافة سيارة', 'Add a car') + '</button><section class="card">';
    h += st.cars.length ? st.cars.map(function (c) { return '<div class="li"><div class="g"><b>' + esc(c.name) + '</b><small>' + (c.plate ? esc(c.plate) + ' · ' : '') + fmt(odo(c)) + KM() + (car() && car().id === c.id ? ' · ' + L('الحالية', 'active') : '') + '</small></div>' + (car() && car().id === c.id ? '' : '<button class="btn ghost sm" data-act="car-use:' + c.id + '" type="button">' + L('اختيار', 'Use') + '</button>') + '<button class="ib" data-act="car-edit:' + c.id + '" type="button" aria-label="Edit">✎</button><button class="ib" data-act="car-del:' + c.id + '" type="button" aria-label="Delete">✕</button></div>'; }).join('') : '<p class="meta">' + L('لا توجد سيارات.', 'No cars yet.') + '</p>';
    return shell(h + '</section>', 'more');
  }
  function moreView() {
    var h = '<h1 class="pg">' + L('المزيد', 'More') + '</h1>';
    h += '<a class="card cont" href="#/garage"><div class="cont-t"><div class="eyebrow">' + L('الجراج', 'Garage') + '</div><h3>' + L('سياراتي', 'My cars') + ': ' + num(st.cars.length) + '</h3></div><span class="pbtn">' + ic('car', 26) + '</span></a>';
    h += '<a class="card cont" href="#/howto"><div class="cont-t"><div class="eyebrow">' + L('دليل الاستخدام', 'HOW TO') + '</div><h3>' + L('كيف تستخدم التطبيق', 'How to use the app') + '</h3></div><span class="pbtn">' + ic('book', 26) + '</span></a>';
    h += '<a class="card cont" href="#/about"><div class="cont-t"><div class="eyebrow">' + L('عن التطبيق', 'About') + '</div><h3>Nilowave Studio · v' + V + '</h3></div><span class="pbtn">' + ic('more', 26) + '</span></a>';
    var np = 'Notification' in window ? Notification.permission : 'unsupported';
    h += '<section class="card"><h2>' + L('الإعدادات', 'Settings') + '</h2><label class="l" for="cur">' + L('رمز العملة', 'Currency label') + '</label><input class="fld" id="cur" value="' + esc(st.money) + '" maxlength="8">' +
      '<label class="chkrow" style="border:0"><input type="checkbox" id="notif"' + (st.notif && np === 'granted' ? ' checked' : '') + (np === 'unsupported' || np === 'denied' ? ' disabled' : '') + '><span>' + L('إشعارات التذكير على هذا الجهاز', 'Reminder notifications on this device') + (np === 'denied' ? ' (' + L('محظورة من المتصفح', 'blocked in browser') + ')' : '') + '</span></label><p class="meta ph">' + L('التنبيهات تظهر دائمًا داخل التطبيق. الإشعارات تظهر عند فتح التطبيق إن سمح المتصفح.', 'Alerts always show inside the app. Notifications appear when you open the app, if your browser allows.') + '</p></section>';
    h += updCard();
    h += '<section class="card"><h2>' + L('نسخة احتياطية', 'Backup') + '</h2><p class="meta">' + L('بياناتك على هذا الجهاز فقط. صدّر نسخة احتياطية قبل تغيير الجهاز أو مسح بيانات المتصفح.', 'Your data lives only on this device. Export a backup before changing device or clearing browser data.') + '</p><div class="row"><button class="btn ghost" data-act="bk-exp" type="button">' + L('تصدير', 'Export') + '</button><label class="btn ghost" style="cursor:pointer">' + L('استعادة', 'Restore') + '<input type="file" id="bk-imp" accept="application/json,.json" hidden></label></div></section>';
    h += '<section class="card"><h2>' + L('تطبيقات Nilowave', 'Nilowave apps') + '</h2>' + lkRows(false) + '</section>';
    return shell(h, 'more');
  }
  function creditsView() {
    var ar = st.lang === 'ar';
    libLoad();
    var h0 = '<h1 class="pg">' + L('نسب الصور', 'Photo credits') + '</h1>';
    if (LIB === 'err') return shell(h0 + '<p class="meta">' + L('تعذر تحميل قائمة الصور. افتح المكتبة مرة واحدة بالإنترنت.', 'Could not load the photo list. Open the library once while online.') + '</p>', 'more');
    if (!LIB || LIB === 'loading') return shell(h0 + '<p class="meta">…</p>', 'more');
    var list = LIB.cars.slice().sort(function (a, b) {
      var x = (a.credit.author || '').toLowerCase(), y = (b.credit.author || '').toLowerCase();
      if (x < y) return -1; if (x > y) return 1; return a.name < b.name ? -1 : 1;
    });
    var counts = {};
    LIB.cars.forEach(function (c) { var l = c.credit.license || ''; counts[l] = (counts[l] || 0) + 1; });
    var chips = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; }).map(function (l) { return '<span class="chip">' + esc(l) + ' · ' + num(counts[l]) + '</span>'; }).join('');
    var rows = list.map(function (c) {
      return '<div class="li"><div class="g"><b>' + esc(c.credit.author || '—') + '</b><small>' + esc(c.name) + '</small></div><a class="chip" href="' + esc(c.credit.file) + '" target="_blank" rel="noopener">' + esc(c.credit.license || '') + '</a></div>';
    }).join('');
    var h = h0;
    h += '<section class="card"><p class="meta" style="margin:0">' + L('كل صورة في مكتبة السيارات من ويكيميديا كومنز، ولكل واحدة مصوّرها ورخصتها كما هي مسجلة في صفحة الملف. الصور هنا مقصوصة ومحوّلة إلى صيغة webp، وهذا تغيير نشير إليه صراحة. اضغط على الرخصة لعرض صفحة الملف الأصلية ومصدرها.', 'Every photo in the Cars library comes from Wikimedia Commons, and each one carries its photographer and licence as recorded on the file page. The copies here are cropped and converted to webp, and we say so. Tap a licence to open the original file page and its source.') + '</p><div class="row" style="margin-top:10px">' + chips + '</div></section>';
    h += '<section class="card"><div class="card-h"><h2 style="margin:0">' + L('المصوّرون والرخص', 'Photographers and licences') + '</h2><small class="meta">' + num(list.length) + '</small></div>' + rows + '</section>';
    return shell(h, 'more');
  }
  function legalLinks() {
    var a = st.lang === 'ar';
    var rows = [['الخصوصية', 'Privacy', 'privacy'], ['الشروط', 'Terms', 'terms'], ['الاسترداد', 'Refunds', 'refunds'], ['الكوكيز', 'Cookies', 'cookies']];
    return rows.map(function (x) { return '<a href="' + (a ? '/ar/' : '/') + x[2] + '/" target="_blank" rel="noopener">' + (a ? x[0] : x[1]) + '</a>'; }).join('') +
      '<a href="mailto:nilowave.studio@outlook.com">' + (a ? 'راسلنا' : 'Contact') + '</a>';
  }
  function aboutView() {
    var h = '<h1 class="pg">' + L('عن التطبيق', 'About') + '</h1>';
    h += '<section class="card"><h2>Nilowave Studio</h2><p class="meta">' + L('Nilowave Studio استوديو مستقل يصنع أدوات وتطبيقات مجانية. شعارنا: من أرض النيل إلى العالم.', 'Nilowave Studio is an independent studio making free tools and apps. From the land of the Nile to the world.') + '</p></section>';
    h += '<section class="card"><div class="f-top"><span class="tile-ic">' + ic('user', 22) + '</span><div><div class="eyebrow" style="margin:0">' + L('المؤسس', 'The founder') + '</div><h2 style="margin:2px 0 0">Mohamed AbdelRaheem</h2></div></div><p class="meta" style="margin-top:10px">' + L('أنا مؤسس Nilowave، ستوديو رقمي مستقل يطوّر أدوات عملية ودورات منظمة للمستقلين. يقوم أسلوبي على وصف واضح لكل مشروع، وسجل واحد منظم لسياق كل عميل، ومراجعة منهجية لكل عمل قبل إطلاقه. وتهدف كل مواد Nilowave إلى أن تكون دقيقة وصريحة حول قدرات الأدوات التي تعلّمها وحدودها معًا.', 'I am the founder of Nilowave, an independent digital studio that develops practical tools and structured courses for freelancers. My approach rests on clear project briefs, a single organised record of each client\'s context, and systematic verification of every deliverable before release. All Nilowave materials aim to be rigorous and candid about both the capabilities and the limitations of the tools they teach.') + '</p><h3 style="margin:12px 0 6px;font-size:.9rem;color:var(--gold)">' + L('تواصل', 'Contact') + '</h3><div class="soc-row">' + FOUNDER_LINKS.map(function (x) { return '<a class="socchip" href="' + x[1] + '" target="_blank" rel="noopener">' + socIc(x[2], 16) + '<span>' + x[0] + '</span></a>'; }).join('') + '</div></section>';
    h += '<section class="card"><h2>Nilo Cars</h2><p class="meta">' + L('تطبيق شامل لصاحب السيارة: صيانة وتذكيرات، وقود ومصروفات، مستندات وتجديدات، رحلات، قوائم شراء وبيع، حاسبة تكلفة، ودليل لمبات التحذير. يعمل دون إنترنت.', 'An all-in-one car owner app: maintenance and reminders, fuel and expenses, documents and renewals, trips, buy and sell checklists, a cost calculator and a warning-lights guide. Works offline.') + '</p><p class="meta">' + L('لا حسابات ولا تتبع: بياناتك محفوظة في هذا المتصفح فقط. الإرشادات عامة ولا تغني عن دليل سيارتك أو فني مختص.', 'No accounts, no tracking: your data stays in this browser only. Guidance is general and does not replace your car manual or a qualified mechanic.') + '</p><div class="row" style="margin-top:10px"><a class="btn ghost" href="#/credits">' + L('نسب الصور والرخص', 'Photo credits and licences') + '</a></div></section>';
    h += '<section class="card"><h2>' + L('تطبيقات Nilowave', 'Nilowave apps') + '</h2>' + lkRows(true) + '</section>';
    h += '<section class="card"><h2>' + L('تابعنا', 'Follow us') + '</h2><div class="soc-row">' + SOCIALS.map(function (x) { return '<a class="socchip" href="' + x[1] + '" target="_blank" rel="noopener">' + socIc(x[2], 16) + '<span>' + x[0] + '</span></a>'; }).join('') + '</div></section>';
    h += '<section class="card"><h2>' + L('بياناتك', 'Your data') + '</h2><p class="meta">' + L('كل ما تحفظه يبقى على هذا الجهاز وحده، ولا يذهب إلى أي مكان. ويمكنك حذفه كله الآن.', 'Everything you save stays on this device only and goes nowhere else. You can delete all of it now.') + '</p><div class="row"><button class="btn ghost" data-act="del-data" type="button">' + L('احذف بياناتي', 'Delete my data') + '</button></div><div class="af-legal">' + legalLinks() + '</div></section>';
    h += '<section class="card"><h2>' + L('الإصدار', 'Version') + '</h2><p class="meta">v' + V + ' · ' + L('رخصة نايلو ويف', 'Nilowave Licence') + '</p><a class="lk" href="mailto:nilowave.studio@outlook.com"><span class="tile-ic">' + ic('mail', 20) + '</span><b>' + L('للملاحظات: ', 'Feedback: ') + 'nilowave.studio@outlook.com</b><span class="lk-go" aria-hidden="true">›</span></a></section>';
    return shell(h, 'more');
  }

  /* ---------- render and events ---------- */
  /* ---------- v0.4 dashboard: health score, charts, calendar, budgets ---------- */
  var calYear = new Date().getFullYear(), calSel = '';
  function ymKey(d) { return String(d).slice(0, 7); }
  function monthsBack(n) { var out = [], d = new Date(); d.setDate(1); for (var i = n - 1; i >= 0; i--) { var x = new Date(d.getFullYear(), d.getMonth() - i, 1); out.push(x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2)); } return out; }
  function monthLabel(k) { var m = Number(k.slice(5, 7)) - 1; var ar = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'], en = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']; return st.lang === 'ar' ? ar[m] : en[m]; }
  function monthData(c, keys) {
    var o = {}; keys.forEach(function (k) { o[k] = { svc: 0, fuel: 0, exp: 0, litres: 0 }; });
    st.svc.forEach(function (x) { if (x.car === c.id && o[ymKey(x.date)]) o[ymKey(x.date)].svc += Number(x.cost) || 0; });
    st.fuel.forEach(function (x) { if (x.car === c.id && o[ymKey(x.date)]) { o[ymKey(x.date)].fuel += Number(x.cost) || 0; o[ymKey(x.date)].litres += Number(x.l) || 0; } });
    st.exp.forEach(function (x) { if (x.car === c.id && o[ymKey(x.date)]) o[ymKey(x.date)].exp += Number(x.amt) || 0; });
    return o;
  }
  function healthScore(c) {
    var s = 100, why = [], d = dueList(c), docs = docList(c);
    var red = d.filter(function (x) { return x.lvl === 'red'; }).length + docs.filter(function (x) { return x.lvl === 'red'; }).length;
    var amb = d.filter(function (x) { return x.lvl === 'amber'; }).length + docs.filter(function (x) { return x.lvl === 'amber'; }).length;
    if (red) { s -= Math.min(60, red * 20); why.push([L('عناصر متأخرة أو منتهية', 'Overdue or expired items'), '-' + Math.min(60, red * 20)]); }
    if (amb) { s -= Math.min(20, amb * 7); why.push([L('عناصر تقترب موعدها', 'Items coming due'), '-' + Math.min(20, amb * 7)]); }
    var last = st.svc.filter(function (x) { return x.car === c.id; }).sort(byDate)[0];
    if (!last) { s -= 15; why.push([L('لا توجد صيانة مسجلة', 'No service logged'), '-15']); }
    else if (daysTo(last.date) < -365) { s -= 15; why.push([L('آخر صيانة منذ أكثر من سنة', 'Last service over a year ago'), '-15']); }
    if (!docs.length) { s -= 5; why.push([L('لا توجد مستندات بتاريخ انتهاء', 'No documents with expiry dates'), '-5']); }
    s = Math.max(0, Math.min(100, s));
    return { score: s, why: why, lvl: s >= 80 ? 'green' : s >= 55 ? 'amber' : 'red' };
  }
  function gaugeSvg(sc, lvl) {
    var col = lvl === 'green' ? '#C9A24B' : lvl === 'amber' ? '#E0A93B' : '#E5675A', C = 2 * Math.PI * 52, dash = C * sc / 100;
    return '<svg viewBox="0 0 120 120" width="132" height="132" role="img" aria-label="' + sc + '/100"><circle cx="60" cy="60" r="52" fill="none" stroke="#1d2a44" stroke-width="10"/><circle cx="60" cy="60" r="52" fill="none" stroke="' + col + '" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + dash.toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 60 60)"/><text x="60" y="66" text-anchor="middle" font-size="30" font-weight="700" fill="#EAE6DA" font-family="Inter,Cairo,sans-serif">' + num(sc) + '</text><text x="60" y="84" text-anchor="middle" font-size="10" fill="#9aa6bd" font-family="Inter,Cairo,sans-serif">/ ' + num(100) + '</text></svg>';
  }
  function barChart(keys, series, colors, goal) {
    var W = 320, H = 150, pl = 8, pb = 22, n = keys.length, bw = (W - pl * 2) / n, max = 0;
    var tot = keys.map(function (k) { var t = 0; series.forEach(function (s) { t += s[k] || 0; }); if (t > max) max = t; return t; });
    if (goal && goal > max) max = goal; if (!max) max = 1;
    var h = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="chart" role="img">';
    keys.forEach(function (k, i) {
      var x = pl + i * bw + bw * .18, w = bw * .64, y = H - pb;
      series.forEach(function (s, si) { var v = s[k] || 0, hh = v / max * (H - pb - 14); if (hh > 0) { y -= hh; h += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="3" fill="' + colors[si] + '"/>'; } });
      h += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (H - 7) + '" text-anchor="middle" font-size="9" fill="#9aa6bd" font-family="Inter,Cairo,sans-serif">' + monthLabel(k) + '</text>';
      if (tot[i] > 0) h += '<text x="' + (x + w / 2).toFixed(1) + '" y="' + (y - 3).toFixed(1) + '" text-anchor="middle" font-size="8.5" fill="#EAE6DA" font-family="Inter,sans-serif">' + num(Math.round(tot[i])) + '</text>';
    });
    if (goal) { var gy = H - pb - goal / max * (H - pb - 14); h += '<line x1="0" x2="' + W + '" y1="' + gy.toFixed(1) + '" y2="' + gy.toFixed(1) + '" stroke="#E5675A" stroke-width="1.4" stroke-dasharray="5 4"/>'; }
    return h + '</svg>';
  }
  function legend(items) { return '<div class="lgd">' + items.map(function (x) { return '<span><i style="background:' + x[1] + '"></i>' + x[0] + '</span>'; }).join('') + '</div>'; }
  function budgetStatus(c) {
    var k = today().slice(0, 7), md = monthData(c, [k])[k], b = st.budget || {}, out = [];
    var tot = md.svc + md.fuel + md.exp;
    if (nn(b.total) > 0) out.push({ id: 'bt', label: L('الميزانية الشهرية', 'Monthly budget'), used: tot, cap: nn(b.total) });
    if (nn(b.fuel) > 0) out.push({ id: 'bf', label: L('ميزانية الوقود', 'Fuel budget'), used: md.fuel, cap: nn(b.fuel) });
    out.forEach(function (x) { x.pct = x.used / x.cap * 100; x.lvl = x.pct >= 100 ? 'red' : x.pct >= 80 ? 'amber' : ''; });
    return out;
  }
  var CAL_TYPES = { svc: ['#C9A24B', 'wrench'], fuel: ['#5FB0E8', 'fuel'], exp: ['#8FD0A0', 'wallet'], docs: ['#E5675A', 'doc'], trips: ['#B79BE8', 'route'] };
  function calEvents(c) {
    var ev = {}; var add = function (d, t, txt) { if (!d) return; (ev[d] = ev[d] || []).push({ t: t, txt: txt }); };
    st.svc.forEach(function (x) { if (x.car === c.id) add(x.date, 'svc', typeName(NC_SERVICES, x.type) + (x.cost ? ' · ' + money(x.cost) : '')); });
    st.fuel.forEach(function (x) { if (x.car === c.id) add(x.date, 'fuel', fmt(x.l, 1) + ' L' + (x.cost ? ' · ' + money(x.cost) : '')); });
    st.exp.forEach(function (x) { if (x.car === c.id) add(x.date, 'exp', typeName(NC_EXP_CATS, x.cat) + ' · ' + money(x.amt)); });
    st.docs.forEach(function (x) { if (x.car === c.id) add(x.exp, 'docs', typeName(NC_DOC_TYPES, x.type) + ' ' + L('(انتهاء)', '(expiry)')); });
    st.svc.forEach(function (x) { if (x.car === c.id && x.nextDate) add(x.nextDate, 'docs', typeName(NC_SERVICES, x.type) + ' ' + L('(موعد قادم)', '(due)')); });
    st.trips.forEach(function (x) { if (x.car === c.id) add(x.date, 'trips', (x.from || '') + ' → ' + (x.to || '')); });
    return ev;
  }
  function calGrid(y, m, ev) {
    var first = new Date(y, m, 1), dim = new Date(y, m + 1, 0).getDate(), off = first.getDay(), td = today(), h = '<div class="cm"><b>' + monthLabel(y + '-' + ('0' + (m + 1)).slice(-2)) + '</b><div class="cg">';
    for (var i = 0; i < off; i++) h += '<span></span>';
    for (var d = 1; d <= dim; d++) {
      var iso = y + '-' + ('0' + (m + 1)).slice(-2) + '-' + ('0' + d).slice(-2), e = ev[iso], cls = 'cd' + (e ? ' has' : '') + (iso === td ? ' td' : '') + (iso === calSel ? ' sel' : '');
      h += '<a href="#/insights" class="' + cls + '"' + (e ? ' data-act="cal:' + iso + '"' : '') + '>' + num(d) + (e ? '<i style="background:' + CAL_TYPES[e[0].t][0] + '"></i>' : '') + '</a>';
    }
    return h + '</div></div>';
  }
  function insightsView() {
    var c = car(), h = '<h1 class="pg">' + L('لوحة المؤشرات', 'Dashboard') + '</h1>';
    if (!c) return shell(h + noCar(), 'tools');
    h += carPick();
    var hs = healthScore(c), keys = monthsBack(6), md = monthData(c, keys), b = st.budget || {};
    h += '<section class="card"><h2>' + L('درجة صحة السيارة', 'Car health score') + '</h2><div class="hs"><div>' + gaugeSvg(hs.score, hs.lvl) + '</div><div class="g">' +
      (hs.why.length ? hs.why.map(function (w) { return '<div class="li" style="padding:6px 0"><div class="g"><small>' + esc(w[0]) + '</small></div><b class="tag ' + (hs.lvl === 'green' ? '' : hs.lvl) + '" dir="ltr">' + num(w[1]) + '</b></div>'; }).join('') : '<p class="meta" style="margin:0">' + L('لا خصومات. كل شيء في موعده.', 'No deductions. Everything is on schedule.') + '</p>') +
      '</div></div><p class="meta" style="margin:8px 0 0">' + L('مؤشر محسوب من سجلاتك أنت (المواعيد والمستندات)، وليس فحصًا ميكانيكيًا للسيارة.', 'An indicator from your own records (due dates and documents), not a mechanical inspection.') + '</p></section>';
    var sp = {}, fl = {}; keys.forEach(function (k) { sp[k] = md[k].svc; });
    var s1 = {}, s2 = {}, s3 = {}, lt = {};
    keys.forEach(function (k) { s1[k] = md[k].svc; s2[k] = md[k].fuel; s3[k] = md[k].exp; lt[k] = md[k].litres; });
    h += '<section class="card"><h2>' + L('الإنفاق الشهري (آخر ٦ أشهر)', 'Monthly spend (last 6 months)') + '</h2>' + barChart(keys, [s1, s2, s3], ['#C9A24B', '#5FB0E8', '#8FD0A0'], nn(b.total) || 0) +
      legend([[L('صيانة', 'Service'), '#C9A24B'], [L('وقود', 'Fuel'), '#5FB0E8'], [L('مصروفات', 'Expenses'), '#8FD0A0']]) + (nn(b.total) > 0 ? '<p class="meta" style="margin:6px 0 0">' + L('الخط المتقطع هو ميزانيتك الشهرية.', 'The dashed line is your monthly budget.') + '</p>' : '') + '</section>';
    h += '<section class="card"><h2>' + L('الوقود الشهري (لترات)', 'Monthly fuel (litres)') + '</h2>' + barChart(keys, [lt], ['#5FB0E8']) + '</section>';
    var bs = budgetStatus(c);
    h += '<section class="card"><div class="card-h"><h2 style="margin:0">' + L('أهداف الميزانية الشهرية', 'Monthly budget goals') + '</h2><button class="btn ghost sm" type="button" data-act="budget">' + L('ضبط', 'Set') + '</button></div>' +
      (bs.length ? bs.map(function (x) { return '<div style="margin:12px 0 4px"><div class="li" style="border:0;padding:0"><div class="g"><b>' + x.label + '</b><small>' + money(x.used) + ' / ' + money(x.cap) + '</small></div><span class="tag ' + x.lvl + '">' + num(Math.round(x.pct)) + '%</span></div><div class="bar"><i class="' + x.lvl + '" style="width:' + Math.min(100, x.pct).toFixed(0) + '%"></i></div></div>'; }).join('') : '<p class="meta">' + L('حدّد سقفًا شهريًا للإنفاق أو الوقود وسننبّهك عند ٨٠٪ وعند تجاوزه.', 'Set a monthly cap for spending or fuel. You are alerted at 80% and when it is passed.') + '</p>') + '</section>';
    var ev = calEvents(c);
    h += '<section class="card"><div class="card-h"><button class="btn ghost sm" type="button" data-act="calyr:-1" aria-label="prev">‹</button><h2 style="margin:0">' + L('تقويم السنة', 'Year calendar') + ' ' + num(calYear) + '</h2><button class="btn ghost sm" type="button" data-act="calyr:1" aria-label="next">›</button></div><div class="cal">';
    for (var m = 0; m < 12; m++) h += calGrid(calYear, m, ev);
    h += '</div>' + legend([[L('صيانة', 'Service'), '#C9A24B'], [L('وقود', 'Fuel'), '#5FB0E8'], [L('مصروف', 'Expense'), '#8FD0A0'], [L('مستند/موعد', 'Document/due'), '#E5675A'], [L('رحلة', 'Trip'), '#B79BE8']]);
    if (calSel && ev[calSel]) h += '<div class="calsel"><b>' + num(calSel) + '</b>' + ev[calSel].map(function (e) { return '<div class="li" style="padding:7px 0"><span class="dot" style="background:' + CAL_TYPES[e.t][0] + '"></span><div class="g"><small>' + esc(e.txt) + '</small></div></div>'; }).join('') + '</div>';
    return shell(h + '</section>', 'tools');
  }
  function budgetForm() {
    var b = st.budget || {};
    form(L('أهداف الميزانية الشهرية', 'Monthly budget goals'), [{ k: 'total', l: L('سقف الإنفاق الشهري (' + st.money + ')', 'Monthly spend cap (' + st.money + ')'), t: 'number' }, { k: 'fuel', l: L('سقف الوقود الشهري (' + st.money + ')', 'Monthly fuel cap (' + st.money + ')'), t: 'number' }], { total: b.total || '', fuel: b.fuel || '' }, function (o) { st.budget = { total: nn(o.total) || '', fuel: nn(o.fuel) || '' }; toast(L('تم الحفظ', 'Saved')); });
  }
  /* ---------- v0.5.1 cars library, Stage 1 ---------- */
  var SEP = '<span class="credsep"> · </span>';
  var LIB = null, libQ = '', libMake = '', libEra = '', libShown = 24, libMB = null;
  function libLoad() { if (LIB !== null) return; LIB = 'loading'; fetch('lib/s1/index.json').then(function (r) { return r.json(); }).then(function (j) { LIB = j; var rt = route()[0]; if (rt === 'library' || rt === 'credits') render(); }).catch(function () { LIB = 'err'; var rt = route()[0]; if (rt === 'library' || rt === 'credits') render(); }); }
  function libSize() {
    if (!('caches' in window)) { libMB = -1; return; }
    caches.open('nilo-cars-photos').then(function (c) { return c.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return c.match(k).then(function (r) { return r ? r.blob() : null; }); })); }); }).then(function (bl) { var t = 0; bl.forEach(function (b) { if (b) t += b.size; }); libMB = t / 1048576; var e = document.getElementById('libsz'); if (e) e.textContent = libSzTxt(); }).catch(function () {});
  }
  function libSzTxt() { return libMB == null ? '…' : libMB < 0 ? '—' : L('مساحة الصور المحفوظة: ', 'Saved photos: ') + num(r1(libMB)) + L(' م.ب من ١٥٠ م.ب', ' MB of 150 MB'); }
  var SPEC_L = { production: ['الإنتاج', 'Production'], class: ['الفئة', 'Class'], body_style: ['الهيكل', 'Body style'], layout: ['التصميم', 'Layout'], engine: ['المحرك', 'Engine'], transmission: ['ناقل الحركة', 'Transmission'], assembly: ['التجميع', 'Assembly'], power: ['القوة', 'Power'], wheelbase: ['قاعدة العجلات', 'Wheelbase'], length: ['الطول', 'Length'], width: ['العرض', 'Width'], height: ['الارتفاع', 'Height'], weight: ['الوزن', 'Weight'], predecessor: ['الطراز السابق', 'Predecessor'], successor: ['الطراز التالي', 'Successor'] };
  var SPEC_K = ['production', 'class', 'body_style', 'layout', 'engine', 'transmission', 'assembly', 'power', 'wheelbase', 'length', 'width', 'height', 'weight', 'predecessor', 'successor'];
  var LIB_ERAS = [['a', 'قبل ١٩٥٠', 'Before 1950'], ['b', '1950–1979', '1950–1979'], ['c', '1980–1999', '1980–1999'], ['d', '2000–2009', '2000–2009'], ['e', '2010–2019', '2010–2019'], ['f', '2020+', '2020+']];
  function libEraOf(y) { if (!y) return ''; return y < 1950 ? 'a' : y < 1980 ? 'b' : y < 2000 ? 'c' : y < 2010 ? 'd' : y < 2020 ? 'e' : 'f'; }
  function libCard(c) {
    var bl = st.lang === 'ar' ? (c.blurb.ar || c.blurb.en) : c.blurb.en, na = L('غير متاح', 'Not available');
    var enNote = st.lang === 'ar' && !c.blurb.ar ? ' <small class="meta">(English)</small>' : '';
    var rows = [[L('الشركة', 'Make'), esc(c.make)]];
    SPEC_K.forEach(function (k) { rows.push([L(SPEC_L[k][0], SPEC_L[k][1]), c.specs[k] ? '<span dir="ltr" style="unicode-bidi:plaintext">' + esc(c.specs[k]) + '</span>' : na]); });
    return '<section class="card libc"><img class="libimg" src="' + esc(c.img) + '" alt="' + esc(c.name) + '" width="240" height="180" loading="lazy"><h2>' + esc(c.name) + '</h2><p class="meta" style="margin:0 0 8px">' + esc(bl) + enNote + '</p>' +
      tbl([L('المواصفة', 'Spec'), L('القيمة', 'Value')], rows) +
      '<p class="meta credline" style="font-size:.72rem;margin:8px 0 0">' +
        '<bdi>' + L('الصورة:', 'Photo:') + '</bdi> <bdi>' + (c.credit.author ? esc(c.credit.author) : '—') + '</bdi>' + SEP +
        '<bdi><a href="' + esc(c.credit.file) + '" target="_blank" rel="noopener">' + esc(c.credit.license || '') + '</a></bdi>' + SEP +
        '<bdi>Wikimedia Commons</bdi>' + '<br>' +
        '<bdi>' + L('معدّلة: مقصوصة ومحوّلة إلى', 'modified: cropped and converted to') + ' webp</bdi>' + '<br>' +
        '<bdi>' + L('النص:', 'Text:') + '</bdi> <bdi><a href="' + esc(st.lang === 'ar' && c.blurb.ar && c.src.ar ? c.src.ar : c.src.en) + '" target="_blank" rel="noopener">Wikipedia</a></bdi>' + SEP +
        '<bdi>CC BY-SA 4.0</bdi>' + SEP + '<bdi>Wikidata ' + esc(c.wd) + '</bdi></p></section>';
  }
  function libFiltered() {
    var q = libQ.trim().toLowerCase();
    return LIB.cars.filter(function (c) { if (libMake && c.make !== libMake) return false; if (libEra && libEraOf(c.year0) !== libEra) return false; if (!q) return true; return (c.name + ' ' + c.make + ' ' + (c.blurb.ar || '') + ' ' + c.blurb.en).toLowerCase().indexOf(q) >= 0; });
  }
  function libList() {
    var l = libFiltered(); if (!l.length) return '<p class="meta">' + L('لا نتائج.', 'No results.') + '</p>';
    return '<p class="meta">' + num(l.length) + L(' سيارة', ' cars') + '</p>' + l.slice(0, libShown).map(libCard).join('') + (l.length > libShown ? '<button class="btn ghost" type="button" data-act="libmore" style="width:100%">' + L('عرض المزيد', 'Show more') + '</button>' : '');
  }
  function libView() {
    libLoad(); libSize();
    var h = '<h1 class="pg">' + L('مكتبة السيارات', 'Cars library') + ' <span class="chip gold">' + L('المرحلة ٢', 'Stage 2') + '</span></h1>';
    if (LIB === 'err') return shell(h + '<p class="meta">' + L('تعذر تحميل المكتبة. افتحها مرة واحدة بالإنترنت.', 'Could not load the library. Open it once while online.') + '</p>', 'tools');
    if (!LIB || LIB === 'loading') return shell(h + '<p class="meta">…</p>', 'tools');
    var makes = {}; LIB.cars.forEach(function (c) { makes[c.make] = 1; }); var mk = Object.keys(makes).sort();
    h += '<section class="card"><p class="meta" style="margin:0">' + L('المرحلة ٢: ', 'Stage 2: ') + num(LIB.cars.length) + L(' طرازًا من ', ' model lines from ') + num(mk.length) + L(' شركة، من أقدم السيارات حتى اليوم. كل بند هو خط طراز بكل أجياله وليس جيلًا واحدًا. الصور والنصوص من مصادر حرة مع نسبتها لأصحابها، وما لا نجده في مصدر يظهر «غير متاح». التغطية ليست كل سيارة صُنعت، وستتوسع على مراحل.', ' makes, from the earliest cars to today. Each entry is a model line across all its generations, not one generation. Photos and text come from free sources with credit, and anything not found shows "Not available". Coverage is not every car ever made; it grows in stages.') + '</p></section>';
    h += '<input class="fld" id="libq" type="search" dir="auto" placeholder="' + L('ابحث بالاسم أو الشركة', 'Search by name or make') + '" value="' + esc(libQ) + '" autocomplete="off"><select class="sel" id="libmk" style="margin:0 0 10px"><option value="">' + L('كل الشركات', 'All makes') + '</option>' + mk.map(function (m) { return '<option' + (m === libMake ? ' selected' : '') + '>' + esc(m) + '</option>'; }).join('') + '</select><select class="sel" id="liber" style="margin:0 0 10px"><option value="">' + L('كل الحقب', 'All eras') + '</option>' + LIB_ERAS.map(function (e) { return '<option value="' + e[0] + '"' + (e[0] === libEra ? ' selected' : '') + '>' + (st.lang === 'ar' ? e[1] : e[2]) + '</option>'; }).join('') + '</select><div id="libl">' + libList() + '</div>';
    h += '<section class="card"><p class="meta" id="libsz" style="margin:0 0 8px">' + libSzTxt() + '</p><button class="btn ghost sm" type="button" data-act="libclear">' + L('مسح الصور المحفوظة', 'Clear saved photos') + '</button><p class="meta" style="font-size:.72rem;margin:8px 0 0">' + L('الصور تُحفظ للعمل دون إنترنت عند فتحها، بحد أقصى ١٥٠ م.ب.', 'Photos are saved for offline use when you open them, capped at 150 MB.') + '</p></section>';
    return shell(h, 'tools');
  }
  /* ---------- v0.5 maintenance care: tyres, smart oil, pre-trip ---------- */
  function dotYear(dot) { var m = String(dot || '').replace(/\D/g, ''); if (m.length !== 4) return null; var w = Number(m.slice(0, 2)), y = 2000 + Number(m.slice(2)); if (w < 1 || w > 53 || y > new Date().getFullYear()) return null; return { w: w, y: y, ageY: ((new Date()) - new Date(y, 0, 1 + (w - 1) * 7)) / 31557600000 }; }
  function kmPerDay(c) {
    var pts = []; st.svc.concat(st.fuel).forEach(function (x) { if (x.car === c.id && Number(x.km) > 0 && x.date) pts.push([x.date, Number(x.km)]); });
    if (c.odo) pts.push([today(), Number(c.odo)]);
    if (pts.length < 2) return null; pts.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
    var a = pts[0], z = pts[pts.length - 1], days = (new Date(z[0] + 'T00:00:00') - new Date(a[0] + 'T00:00:00')) / 86400000, km = z[1] - a[1];
    return days >= 14 && km > 0 ? km / days : null;
  }
  function oilEstimate(c) {
    var last = st.svc.filter(function (x) { return x.car === c.id && x.type === 'oil' && x.nextKm; }).sort(byDate)[0], kpd = kmPerDay(c);
    if (!last) return null; var left = Number(last.nextKm) - odo(c), out = { last: last, left: left, kpd: kpd };
    if (kpd && left > 0) { out.days = Math.round(left / kpd); var d = new Date(); d.setDate(d.getDate() + out.days); out.date = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    return out;
  }
  function tyreStatus(c) {
    var t = c.tyre || {}, out = [], dy = dotYear(t.dot);
    if (dy) { var a = dy.ageY; out.push({ lvl: a >= 10 ? 'red' : a >= 6 ? 'amber' : '', id: 'ty-age', txt: L('عمر الإطارات ', 'Tyre age ') + num(r1(a)) + L(' سنة', ' years') + (a >= 10 ? L(' (استبدلها)', ' (replace)') : a >= 6 ? L(' (افحصها عند فني)', ' (have them inspected)') : '') }); }
    if (t.pDate) { var dd = -daysTo(t.pDate); out.push({ lvl: dd > 45 ? 'amber' : '', id: 'ty-p', txt: L('آخر قياس للضغط منذ ', 'Last pressure check ') + num(dd) + L(' يوم', ' days ago') }); }
    else out.push({ lvl: '', id: 'ty-p0', txt: L('لم تسجل قياس ضغط بعد', 'No pressure reading logged yet') });
    return out;
  }
  function careView() {
    var c = car(), h = '<h1 class="pg">' + L('العناية والصيانة', 'Care and maintenance') + '</h1>'; if (!c) return shell(h + noCar(), 'tools'); h += carPick();
    var t = c.tyre || {}, ts = tyreStatus(c), dy = dotYear(t.dot);
    h += '<section class="card"><div class="card-h"><h2 style="margin:0">' + L('الإطارات', 'Tyres') + '</h2><button class="btn ghost sm" type="button" data-act="tyre">' + L('تعديل', 'Edit') + '</button></div>' +
      '<div class="stats3"><div class="stat"><b>' + (dy ? num(r1(dy.ageY)) : '—') + '</b><span>' + L('العمر (سنة)', 'age (years)') + '</span></div><div class="stat"><b>' + (t.readF ? num(t.readF) + '/' + num(t.readR || t.readF) : '—') + '</b><span>' + L('الضغط أمامي/خلفي', 'psi front/rear') + '</span></div><div class="stat"><b>' + (t.recF ? num(t.recF) + '/' + num(t.recR || t.recF) : '—') + '</b><span>' + L('الموصى به', 'recommended') + '</span></div></div>' +
      ts.map(function (x) { return '<div class="li lt-' + x.lvl + '"><div class="g"><small>' + esc(x.txt) + '</small></div><span class="tag ' + (x.lvl || 'green') + '">' + (x.lvl === 'red' ? L('عاجل', 'Urgent') : x.lvl === 'amber' ? L('قريبًا', 'Soon') : 'OK') + '</span></div>'; }).join('') +
      (t.readF && t.recF && Math.abs(Number(t.readF) - Number(t.recF)) > 3 ? '<p class="meta" style="color:#E0A93B">' + L('ضغط الأمامي بعيد عن الموصى به بأكثر من ٣ psi.', 'Front pressure is more than 3 psi from recommended.') + '</p>' : '') +
      '<p class="meta" style="margin:8px 0 0;font-size:.74rem">' + L('كود DOT: آخر ٤ أرقام على جدار الإطار (أسبوع ثم سنة، مثل ٢٤٢٣ = الأسبوع ٢٤ من ٢٠٢٣). عمر الإطار إرشاد عام: افحصه من ٦ سنوات، واتبع تعليمات الشركة المصنّعة.', 'DOT code: the last 4 digits on the tyre wall (week then year, e.g. 2423 = week 24 of 2023). Age limits are general guidance: have tyres inspected from 6 years and follow the tyre maker.') + '</p></section>';
    var oe = oilEstimate(c);
    h += '<section class="card"><h2>' + L('عدّاد الزيت الذكي', 'Smart oil counter') + '</h2>' + (oe ? '<div class="stats3"><div class="stat"><b>' + fmt(Math.max(0, oe.left)) + '</b><span>' + L('كم متبقي', 'km left') + '</span></div><div class="stat"><b>' + (oe.kpd ? fmt(oe.kpd, 1) : '—') + '</b><span>' + L('كم/يوم فعلي', 'km/day actual') + '</span></div><div class="stat"><b>' + (oe.days != null ? num(oe.days) : '—') + '</b><span>' + L('يوم تقريبًا', 'days (est.)') + '</span></div></div><p class="meta">' +
      (oe.left <= 0 ? L('تجاوزت موعد التغيير.', 'The change is overdue.') : oe.date ? L('تغيير الزيت المتوقع حوالي ', 'Expected oil change around ') + num(oe.date) + L(' بحسب استخدامك الفعلي.', ' based on your actual use.') : L('نحتاج قراءتين للعداد بينهما ١٤ يومًا على الأقل لحساب معدل استخدامك.', 'We need two odometer readings at least 14 days apart to estimate your use.')) + '</p>' : '<p class="meta">' + L('سجّل تغيير زيت واحدًا مع العداد والفاصل لنقدّر الموعد.', 'Log one oil change with odometer and interval to get an estimate.') + '</p>') + '</section>';
    var S = st.chk.trip || {}, n = 0; NC_TRIP.forEach(function (x, i) { if (S[i]) n++; });
    h += '<a class="card cont" href="#/trip"><div class="cont-t"><div class="eyebrow">' + L('قبل السفر', 'Before a trip') + '</div><h3>' + L('قائمة فحص ما قبل الرحلة', 'Pre-trip checklist') + '</h3><small class="meta">' + num(n) + ' / ' + num(NC_TRIP.length) + '</small></div><span class="pbtn">' + ic('check', 24) + '</span></a>';
    h += '<a class="card cont" href="#/docs"><div class="cont-t"><div class="eyebrow">' + L('تذكيرات', 'Reminders') + '</div><h3>' + L('الرخص والمخالفات والرسوم', 'Licences, fines and fees') + '</h3><small class="meta">' + L('تُضاف في المستندات مع تاريخ الاستحقاق', 'Add them in Documents with a due date') + '</small></div><span class="pbtn">' + ic('doc', 24) + '</span></a>';
    return shell(h, 'tools');
  }
  function tyreForm() {
    var c = car(), t = c.tyre || {};
    form(L('الإطارات', 'Tyres'), [{ k: 'dot', l: L('كود DOT (٤ أرقام، مثل 2423)', 'DOT code (4 digits, e.g. 2423)'), t: 'text' }, { k: 'recF', l: L('الضغط الموصى به أمامي (psi)', 'Recommended front (psi)'), t: 'number' }, { k: 'recR', l: L('الضغط الموصى به خلفي (psi)', 'Recommended rear (psi)'), t: 'number' }, { k: 'readF', l: L('آخر قياس أمامي (psi)', 'Last reading front (psi)'), t: 'number' }, { k: 'readR', l: L('آخر قياس خلفي (psi)', 'Last reading rear (psi)'), t: 'number' }, { k: 'pDate', l: L('تاريخ القياس', 'Reading date'), t: 'date' }],
      { dot: t.dot || '', recF: t.recF || '', recR: t.recR || '', readF: t.readF || '', readR: t.readR || '', pDate: t.pDate || today() },
      function (o) { if (o.dot && !dotYear(o.dot)) return L('كود DOT غير صحيح (٤ أرقام: أسبوع ثم سنة)', 'Invalid DOT code (4 digits: week then year)'); c.tyre = { dot: o.dot.replace(/\D/g, ''), recF: nn(o.recF) || '', recR: nn(o.recR) || '', readF: nn(o.readF) || '', readR: nn(o.readR) || '', pDate: o.pDate }; toast(L('تم الحفظ', 'Saved')); });
  }
  /* ---------- v0.6 workshops and money ---------- */
  function stars(n) { n = Math.round(n); return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); }
  function shopsView() {
    var c = car(), h = '<h1 class="pg">' + L('سجل الورش وعروض الأسعار', 'Workshops and quotes') + '</h1>'; if (!c) return shell(h + noCar(), 'tools'); h += carPick();
    var all = mine(st.shops).sort(byDate);
    h += '<button class="btn" data-act="add:shops" type="button" style="width:100%;margin-bottom:10px">+ ' + L('إضافة ورشة أو عرض سعر', 'Add workshop or quote') + '</button>';
    var q = all.filter(function (x) { return x.kind === 'quote'; }), g = {};
    q.forEach(function (x) { var k = String(x.work || '').trim().toLowerCase(); if (k) (g[k] = g[k] || []).push(x); });
    var gk = Object.keys(g).filter(function (k) { return g[k].length > 1; });
    if (gk.length) h += '<section class="card"><h2>' + L('مقارنة العروض', 'Quote comparison') + '</h2>' + gk.map(function (k) { var l = g[k].slice().sort(function (a, b) { return nn(a.price) - nn(b.price); }), lo = nn(l[0].price); return '<div style="margin:8px 0"><b>' + esc(l[0].work) + '</b>' + l.map(function (x, i) { return '<div class="li" style="padding:6px 0"><div class="g"><small>' + esc(x.name) + '</small></div><b>' + money(x.price) + '</b>' + (i === 0 ? '<span class="tag green">' + L('الأرخص', 'Lowest') + '</span>' : '<span class="tag">+' + fmt((nn(x.price) - lo) / lo * 100) + '%</span>') + '</div>'; }).join('') + '</div>'; }).join('') + '</section>';
    var done = all.filter(function (x) { return x.kind !== 'quote'; }), by = {};
    done.forEach(function (x) { var k = x.name.trim().toLowerCase(); (by[k] = by[k] || { name: x.name, phone: x.phone, n: 0, sum: 0, rs: 0, rn: 0 }); var b = by[k]; b.n++; b.sum += nn(x.price); if (nn(x.rating) > 0) { b.rs += nn(x.rating); b.rn++; } if (x.phone) b.phone = x.phone; });
    var bl = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return (b.rn ? b.rs / b.rn : 0) - (a.rn ? a.rs / a.rn : 0); });
    if (bl.length) h += '<section class="card"><h2>' + L('الورش التي تعاملت معها', 'Workshops you used') + '</h2>' + bl.map(function (b) { return '<div class="li"><div class="g"><b>' + esc(b.name) + '</b><small>' + num(b.n) + L(' مرة · متوسط ', ' visits · avg ') + money(b.sum / b.n) + (b.rn ? ' · ' + stars(b.rs / b.rn) : '') + '</small></div>' + (b.phone ? '<a class="btn ghost sm" href="tel:' + esc(b.phone) + '">' + L('اتصال', 'Call') + '</a>' : '') + '</div>'; }).join('') + '</section>';
    h += '<section class="card"><h2>' + L('السجل', 'History') + '</h2>' + (all.length ? all.map(function (x) { return liRow('shops', x, esc(x.name) + ' · ' + esc(x.work || ''), num(x.date) + ' · ' + money(x.price) + (x.rating ? ' · ' + stars(nn(x.rating)) : ''), '<span class="tag ' + (x.kind === 'quote' ? 'amber' : 'green') + '">' + (x.kind === 'quote' ? L('عرض', 'Quote') : L('تم', 'Done')) + '</span>'); }).join('') : '<p class="meta">' + L('لا يوجد شيء بعد.', 'Nothing yet.') + '</p>') + '</section>';
    return shell(h, 'tools');
  }
  function wIn(sec, k, l, ph, step) { var v = (st.w[sec] || {})[k]; return '<label class="l">' + l + '</label><input class="fld" type="number" inputmode="decimal" step="any" min="0" data-w="' + sec + ':' + k + '" value="' + esc(v == null ? '' : v) + '"' + (ph ? ' placeholder="' + esc(ph) + '"' : '') + '>'; }
  function resCalc(o) {
    var ref = nn(o.ref), age = nn(o.age), km = nn(o.km), cond = nn(o.cond) || 3; if (!(ref > 0)) return '<p class="meta">' + L('أدخل سعر سيارة مشابهة من إعلانات السوق.', 'Enter the price of a similar car from market ads.') + '</p>';
    var exp = age * 15000, diff = km - exp, adj = -diff / 1000 * 0.006; adj = Math.max(-0.3, Math.min(0.15, adj));
    var cf = { 1: -0.15, 2: -0.07, 3: 0, 4: 0.04, 5: 0.07 }[Math.round(cond)] || 0, mid = ref * (1 + adj + cf);
    return '<div class="stats3"><div class="stat"><b>' + fmt(mid * .93) + '</b><span>' + L('الأدنى', 'low') + '</span></div><div class="stat"><b>' + fmt(mid) + '</b><span>' + L('المتوقع', 'likely') + '</span></div><div class="stat"><b>' + fmt(mid * 1.07) + '</b><span>' + L('الأعلى', 'high') + '</span></div></div><p class="meta" style="font-size:.74rem">' + L('تقدير من الأرقام التي أدخلتها: تعديل على السعر المرجعي حسب الكيلومترات مقارنة بـ ١٥٠٠٠ كم/سنة، وحسب الحالة. ليس تقييمًا للسوق ولا يعرف أسعار اليوم.', 'An estimate from the figures you enter: the reference price adjusted for km versus 15,000 km/year, and for condition. It is not a market valuation and does not know today\'s prices.') + '</p>';
  }
  function resaleView() {
    var h = '<h1 class="pg">' + L('تقدير سعر إعادة البيع', 'Resale estimate') + '</h1><section class="card">' + wIn('res', 'ref', L('سعر سيارة مشابهة في إعلانات السوق (' + st.money + ')', 'Price of a similar car in market ads (' + st.money + ')')) + wIn('res', 'age', L('عمر سيارتك (سنوات)', 'Your car age (years)')) + wIn('res', 'km', L('كيلومترات سيارتك', 'Your car km')) + wIn('res', 'cond', L('الحالة من ١ (ضعيفة) إلى ٥ (ممتازة)', 'Condition 1 (poor) to 5 (excellent)'), '3') + '<div id="w-res" style="margin-top:12px">' + resCalc(st.w.res) + '</div></section>';
    return shell(h, 'tools');
  }
  function finCalc(o) {
    var price = nn(o.price), down = nn(o.down), n = nn(o.months), rate = nn(o.rate), loan = price - down; if (!(loan > 0 && n > 0)) return '<p class="meta">' + L('أدخل السعر والمقدم وعدد الأشهر.', 'Enter price, down payment and months.') + '</p>';
    var m, tot; if (o.mode === 'flat') { tot = loan * (1 + rate / 100 * n / 12); m = tot / n; } else { var i = rate / 100 / 12; m = i > 0 ? loan * i / (1 - Math.pow(1 + i, -n)) : loan / n; tot = m * n; }
    return '<div class="stats3"><div class="stat"><b>' + fmt(m) + '</b><span>' + L('القسط الشهري', 'monthly') + '</span></div><div class="stat"><b>' + fmt(tot - loan) + '</b><span>' + L('إجمالي الفوائد', 'total interest') + '</span></div><div class="stat"><b>' + fmt(tot + down) + '</b><span>' + L('إجمالي ما تدفعه', 'total paid') + '</span></div></div><p class="meta" style="font-size:.74rem">' + L('حساب تقريبي من الأرقام المدخلة. عقدك الفعلي قد يضيف رسومًا وتأمينًا ومصاريف إدارية، فراجع الجدول الرسمي من الجهة الممولة.', 'An approximation from the numbers you enter. Your real contract may add fees, insurance and admin charges, so check the lender\'s official schedule.') + '</p>';
  }
  function financeView() {
    var f = st.w.fin, h = '<h1 class="pg">' + L('حاسبة الأقساط والتمويل', 'Instalment and finance calculator') + '</h1><section class="card"><label class="l">' + L('طريقة حساب الفائدة', 'Interest method') + '</label><select class="sel" data-w="fin:mode"><option value="annuity"' + (f.mode !== 'flat' ? ' selected' : '') + '>' + L('متناقصة (قسط ثابت)', 'Reducing balance (fixed instalment)') + '</option><option value="flat"' + (f.mode === 'flat' ? ' selected' : '') + '>' + L('ثابتة على أصل المبلغ (Flat)', 'Flat rate on the original amount') + '</option></select>' +
      wIn('fin', 'price', L('سعر السيارة (' + st.money + ')', 'Car price (' + st.money + ')')) + wIn('fin', 'down', L('المقدم', 'Down payment')) + wIn('fin', 'rate', L('الفائدة السنوية %', 'Annual interest %')) + wIn('fin', 'months', L('عدد الأشهر', 'Number of months')) + '<div id="w-fin" style="margin-top:12px">' + finCalc(f) + '</div></section>';
    return shell(h, 'tools');
  }
  function tripCalc(o) {
    var d = nn(o.km), cons = nn(o.cons), fp = nn(o.fuelP); if (!(d > 0 && cons > 0 && fp > 0)) return '<p class="meta">' + L('أدخل المسافة والاستهلاك وسعر اللتر.', 'Enter distance, consumption and fuel price.') + '</p>';
    var rt = o.round !== '0', dist = d * (rt ? 2 : 1), fuel = dist * cons / 100 * fp, tolls = nn(o.tolls) * (rt ? 2 : 1), tot = fuel + tolls, pax = Math.max(1, nn(o.pax) || 1);
    return '<div class="stats3"><div class="stat"><b>' + fmt(dist * cons / 100, 1) + '</b><span>' + L('لتر', 'litres') + '</span></div><div class="stat"><b>' + fmt(fuel) + '</b><span>' + L('الوقود', 'fuel') + '</span></div><div class="stat"><b>' + fmt(tot) + '</b><span>' + L('الإجمالي مع الطريق', 'total with tolls') + '</span></div></div><p class="meta">' + L('نصيب الفرد: ', 'Per person: ') + '<b>' + money(tot / pax) + '</b> (' + num(pax) + L(' أشخاص', ' people') + ')</p>';
  }
  function tripPlanView() {
    var c = car(), t = st.w.trip, f = c ? fuelStats(c) : { avg: null }; if (!t.cons && f.avg) t.cons = r1(f.avg); if (!t.fuelP && c && f.litres > 0 && f.cost > 0) t.fuelP = r2(f.cost / f.litres);
    var h = '<h1 class="pg">' + L('مخطط الرحلة', 'Trip planner') + '</h1><section class="card">' + wIn('trip', 'km', L('المسافة في اتجاه واحد (كم)', 'One-way distance (km)')) + wIn('trip', 'cons', L('الاستهلاك (لتر/١٠٠ كم)', 'Consumption (L/100 km)')) + wIn('trip', 'fuelP', L('سعر اللتر (' + st.money + ')', 'Fuel price per litre (' + st.money + ')')) + wIn('trip', 'tolls', L('رسوم الطريق في اتجاه واحد', 'Tolls one way')) + wIn('trip', 'pax', L('عدد الأشخاص', 'People')) +
      '<label class="l">' + L('الذهاب والعودة', 'Round trip') + '</label><select class="sel" data-w="trip:round"><option value="1"' + (t.round !== '0' ? ' selected' : '') + '>' + L('نعم', 'Yes') + '</option><option value="0"' + (t.round === '0' ? ' selected' : '') + '>' + L('اتجاه واحد', 'One way') + '</option></select><div id="w-trip" style="margin-top:12px">' + tripCalc(t) + '</div></section><p class="meta">' + L('الاستهلاك وسعر اللتر يُملآن من سجل الوقود إن وُجد. المسافة ورسوم الطريق تدخلها أنت، فالتطبيق لا يعرف الخرائط.', 'Consumption and fuel price are filled from your fuel log if available. You enter distance and tolls, because the app has no maps.') + '</p>';
    return shell(h, 'tools');
  }
  /* ---------- v0.7 safety and records: emergency mode, service sheet, photo album, fault assistant ---------- */
  var ALB = 'nilo-cars-album', ALB_CAP = 60 * 1024 * 1024, albMB = null, albCache = null;
  function ecg() { if (!st.ec) st.ec = {}; return st.ec; }
  function emgSheet() {
    var c = car(); if (!c) return '';
    var e = ecg(), ar = st.lang === 'ar', out = [];
    out.push(ar ? 'بطاقة سيارة — Nilo Cars' : 'Car sheet - Nilo Cars');
    out.push((ar ? 'السيارة: ' : 'Car: ') + c.name + (c.plate ? ' | ' + c.plate : '') + (c.year ? ' | ' + c.year : '') + (e.color ? ' | ' + e.color : ''));
    if (e.insurer || e.policy) out.push((ar ? 'التأمين: ' : 'Insurance: ') + [e.insurer, e.policy ? (ar ? 'بوليصة ' : 'policy ') + e.policy : ''].filter(Boolean).join(' | '));
    if (e.roadName || e.roadPhone) out.push((ar ? 'المساعدة على الطريق: ' : 'Roadside: ') + [e.roadName, e.roadPhone].filter(Boolean).join(' | '));
    [1, 2].forEach(function (i) { var n = e['c' + i + 'Name'], p = e['c' + i + 'Phone']; if (n || p) out.push((ar ? 'للتواصل: ' : 'Contact: ') + [n, p].filter(Boolean).join(' | ')); });
    out.push(ar ? 'ملاحظة: هذه بطاقة من تطبيق Nilo Cars على جهازي وليست مستندًا رسميًا.' : 'Note: this sheet comes from the Nilo Cars app on my device. It is not an official document.');
    return out.join('\n');
  }
  function emergencyView() {
    var c = car(), h = '<h1 class="pg">' + L('وضع الطوارئ', 'Emergency mode') + '</h1>';
    if (!c) return shell(h + noCar(), '');
    var e = ecg(), calls = [];
    if (e.roadPhone) calls.push([e.roadName || L('المساعدة على الطريق', 'Roadside'), e.roadPhone, 'alert']);
    if (e.insPhone) calls.push([e.insurer || L('التأمين', 'Insurance'), e.insPhone, 'briefcase']);
    [1, 2].forEach(function (i) { var n = e['c' + i + 'Name'], p = e['c' + i + 'Phone']; if (p) calls.push([n || L('طوارئ', 'Emergency'), p, 'user']); });
    h += '<section class="emg"><div class="eyebrow">' + L('سيارتي الآن', 'My car now') + '</div><div class="plate">' + esc(c.plate || '—') + '</div><p style="margin:6px 0 0">' + esc(c.name) + (c.year ? ' · ' + num(c.year) : '') + (e.color ? ' · ' + esc(e.color) : '') + '</p><div class="emg-btns">' +
      calls.map(function (x) { return '<a href="tel:' + esc(x[1]) + '">' + ic(x[2], 20) + '<span>' + esc(x[0]) + '</span></a>'; }).join('') +
      '<button class="gh" type="button" data-act="emg-share">' + ic('doc', 20) + '<span>' + L('مشاركة البطاقة', 'Share the sheet') + '</span></button>' +
      '<button class="gh' + (calls.length % 2 === 0 ? ' full' : '') + '" type="button" data-act="emg-edit">' + L('تعديل بيانات الطوارئ', 'Edit emergency details') + '</button></div></section>';
    if (!calls.length) h += '<p class="meta ph">' + L('أضف رقم المساعدة على الطريق ورقم التأمين وشخصًا للتواصل ليظهر زر اتصال مباشر هنا.', 'Add roadside, insurance and one contact number and a one-tap call button appears here.') + '</p>';
    h += '<section class="card"><div class="card-h"><h2 style="margin:0">' + L('بطاقة السيارة', 'Car sheet') + '</h2><button class="btn ghost sm" type="button" data-act="emg-copy">' + L('نسخ', 'Copy') + '</button></div><p class="meta">' + L('أرسلها لمن يحتاجها: ورشة، ونش، أو شخص يذهب بدلًا منك.', 'Send it to anyone who needs it: a garage, a tow truck, or someone going in your place.') + '</p><textarea class="shs" id="shs" readonly rows="7">' + esc(emgSheet()) + '</textarea></section>';
    h += '<section class="card"><h2>' + L('لو حصل حادث', 'If there is an accident') + '</h2><ol class="fstep">' + NC_ACCIDENT.map(function (x) { return '<li>' + esc(st.lang === 'ar' ? x[0] : x[1]) + '</li>'; }).join('') + '</ol></section>';
    return shell(h, '');
  }
  function emgForm() {
    var e = ecg(), F = [[L('لون السيارة', 'Car colour'), 'color', 'text'], [L('شركة التأمين', 'Insurance company'), 'insurer', 'text'], [L('رقم البوليصة', 'Policy number'), 'policy', 'text'], [L('رقم هاتف التأمين', 'Insurance phone'), 'insPhone', 'tel'], [L('اسم المساعدة على الطريق', 'Roadside name'), 'roadName', 'text'], [L('رقم المساعدة على الطريق', 'Roadside phone'), 'roadPhone', 'tel'], [L('اسم شخص للتواصل', 'Contact name'), 'c1Name', 'text'], [L('رقم هذا الشخص', 'Contact phone'), 'c1Phone', 'tel'], [L('اسم شخص ثانٍ', 'Second contact name'), 'c2Name', 'text'], [L('رقم الشخص الثاني', 'Second contact phone'), 'c2Phone', 'tel']];
    var v = {}; F.forEach(function (f) { v[f[1]] = e[f[1]] || ''; });
    form(L('بيانات الطوارئ', 'Emergency details'), F.map(function (f) { return { k: f[1], l: f[0], t: f[2] }; }), v, function (o) { F.forEach(function (f) { ecg()[f[1]] = o[f[1]]; }); toast(L('تم الحفظ', 'Saved')); });
  }
  function emgShare() {
    var t = emgSheet();
    if (navigator.share) { navigator.share({ text: t }).catch(function () {}); return; }
    emgCopy();
  }
  function emgCopy() {
    var t = emgSheet();
    var done = function () { toast(L('تم نسخ البطاقة', 'Sheet copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done).catch(function () { emgPick(); });
    else emgPick();
  }
  function emgPick() {
    var ta = document.getElementById('shs'); if (!ta) return;
    ta.removeAttribute('readonly'); ta.focus(); ta.select();
    try { document.execCommand('copy'); toast(L('تم نسخ البطاقة', 'Sheet copied')); } catch (e) { toast(L('حدّد النص وانسخه', 'Select the text and copy')); }
    ta.setAttribute('readonly', 'readonly');
  }
  /* service history sheet */
  function sheetView() {
    var c = car(), h = '<h1 class="pg noprint">' + L('كشف سجل الصيانة', 'Service history sheet') + '</h1>';
    if (!c) return shell(h + noCar(), 'tools');
    var s = mine(st.svc).sort(byDate).reverse(), dl = docList(c), T = totals(c), f = fuelStats(c);
    h += '<div class="row noprint" style="margin:0 0 10px"><button class="btn" type="button" data-act="print">' + L('طباعة أو حفظ PDF', 'Print or save as PDF') + '</button><a class="btn ghost" href="#/report">' + L('التقرير الكامل', 'Full report') + '</a></div>';
    h += '<section class="sheet"><div class="sh-h"><div><div style="font-weight:700;letter-spacing:.18em;font-size:.7rem;color:#7a5a12">NILOWAVE STUDIO</div><h1 style="margin:2px 0 0">' + L('كشف سجل الصيانة', 'Service history sheet') + '</h1></div><div style="text-align:end;font-size:.78rem;color:#5b6378">' + L('تاريخ الطبع', 'Printed') + '<br>' + num(today()) + '</div></div>';
    h += tbl([L('السيارة', 'Car'), L('اللوحة', 'Plate'), L('سنة الصنع', 'Year'), L('العداد', 'Odometer')], [[esc(c.name), esc(c.plate || '—'), c.year ? num(c.year) : '—', '<span dir="ltr" style="unicode-bidi:plaintext">' + fmt(odo(c)) + KM() + '</span>']]);
    h += '<h2 style="margin-top:14px">' + L('أعمال الصيانة', 'Service work') + '</h2>';
    h += s.length ? tbl([L('التاريخ', 'Date'), L('العمل', 'Work'), 'km', L('التكلفة', 'Cost')], s.map(function (x) { return ['<span class="nw">' + num(x.date) + '</span>', typeName(NC_SERVICES, x.type) + (x.note ? ' — ' + esc(x.note) : ''), x.km ? '<span class="nw">' + fmt(x.km) + '</span>' : '—', x.cost ? '<span class="nw" dir="ltr" style="unicode-bidi:plaintext">' + money(x.cost) + '</span>' : '—']; })) : '<p>' + L('لا توجد أعمال صيانة مسجلة.', 'No service work recorded.') + '</p>';
    h += tbl([L('إجمالي الصيانة', 'Service total'), '<span class="tot" dir="ltr" style="unicode-bidi:plaintext">' + money(T.svc) + '</span>'], [[L('عدد الأعمال', 'Entries'), num(s.length)]]);
    if (dl.length) h += '<h2 style="margin-top:14px">' + L('المستندات', 'Documents') + '</h2>' + tbl([L('المستند', 'Document'), L('تاريخ الانتهاء', 'Expiry')], dl.map(function (d) { return [typeName(NC_DOC_TYPES, d.item.type), '<span class="nw">' + num(d.item.exp) + '</span>']; }));
    if (f.avg) h += '<p style="font-size:.82rem;margin:10px 0 0">' + L('متوسط الاستهلاك المسجل: ', 'Recorded average consumption: ') + fmt(f.avg, 1) + ' L/100km</p>';
    h += '<div class="sh-f">' + L('طُبع هذا الكشف من تطبيق Nilo Cars على جهاز صاحب السيارة في ', 'This sheet was printed from the Nilo Cars app on the owner device on ') + num(today()) + L('. التطبيق لا يتحقق من الأعمال المذكورة ولا يصدر أي مستند رسمي، والبيانات من إدخال صاحب السيارة.', '. The app does not verify the work listed and issues no official document. All entries are typed by the car owner.') + '</div></section>';
    return shell(h, 'tools');
  }
  /* photo album */
  function albOpen() { if (albCache) return Promise.resolve(albCache); return caches.open(ALB).then(function (c) { albCache = c; return c; }); }
  function albSzTxt() { if (albMB == null) return '…'; if (albMB < 0) return L('غير متاح في هذا المتصفح', 'Not available in this browser'); return albMB < 1 ? L('المستخدم: ', 'Used: ') + num(Math.max(1, Math.round(albMB * 1024))) + L(' ك.ب من ٦٠ م.ب', ' KB of 60 MB') : L('المستخدم: ', 'Used: ') + num(r1(albMB)) + L(' م.ب من ٦٠ م.ب', ' MB of 60 MB'); }
  function albSize() {
    if (!('caches' in window)) { albMB = -1; return; }
    albOpen().then(function (c) { return c.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return c.match(k).then(function (r) { return r ? r.blob() : null; }); })); }); })
      .then(function (bl) {
        var t = 0; bl.forEach(function (b) { if (b) t += b.size; }); albMB = t / 1048576;
        var e = document.getElementById('albsz'); if (e) e.textContent = albSzTxt();
        var b2 = document.getElementById('albbar'); if (b2) b2.style.width = Math.min(100, albMB / 60 * 100).toFixed(1) + '%';
      }).catch(function () {});
  }
  function albPaint() {
    if (!('caches' in window)) return;
    albOpen().then(function (c) {
      Array.prototype.forEach.call(document.querySelectorAll('img[data-alb]'), function (im) {
        c.match('a-' + im.getAttribute('data-alb')).then(function (r) { if (!r) return; r.blob().then(function (b) { im.src = URL.createObjectURL(b); }); }).catch(function () {});
      });
      var big = document.getElementById('albv');
      if (big) c.match('a-' + big.getAttribute('data-id')).then(function (r) { if (r) r.blob().then(function (b) { big.src = URL.createObjectURL(b); }); }).catch(function () {});
    }).catch(function () {});
  }
  function compressImg(file, cb) {
    var img = new Image(), url = URL.createObjectURL(file);
    img.onload = function () {
      var max = 1400, w = img.naturalWidth || 0, hh = img.naturalHeight || 0;
      if (!w || !hh) { URL.revokeObjectURL(url); cb(null); return; }
      if (w > max || hh > max) { var k = Math.min(max / w, max / hh); w = Math.round(w * k); hh = Math.round(hh * k); }
      var cv = document.createElement('canvas'); cv.width = w; cv.height = hh;
      try { cv.getContext('2d').drawImage(img, 0, 0, w, hh); } catch (e) { URL.revokeObjectURL(url); cb(null); return; }
      URL.revokeObjectURL(url);
      if (cv.toBlob) cv.toBlob(function (b) { cb(b); }, 'image/jpeg', 0.72); else cb(null);
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb(null); };
    img.src = url;
  }
  function albAdd(file) {
    var c = car(); if (!c) return;
    if (!('caches' in window)) { toast(L('هذا المتصفح لا يحفظ الصور', 'This browser cannot store photos')); return; }
    compressImg(file, function (b) {
      if (!b) { toast(L('تعذر قراءة الصورة', 'Could not read the image')); return; }
      albOpen().then(function (cache) {
        return cache.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return cache.match(k).then(function (r) { return r ? r.blob() : null; }); })); }).then(function (bl) {
          var t = 0; bl.forEach(function (x) { if (x) t += x.size; });
          if (t + b.size > ALB_CAP) { toast(L('الألبوم ممتلئ (٦٠ م.ب). احذف صورًا قديمة أولًا.', 'Album is full (60 MB). Delete old photos first.')); return; }
          var id = uid();
          return cache.put('a-' + id, new Response(b, { headers: { 'Content-Type': 'image/jpeg' } })).then(function () {
            if (!st.photos) st.photos = [];
            st.photos.push({ id: id, car: c.id, date: today(), km: odo(c) || '', note: '', size: b.size });
            save(); render(); toast(L('تمت إضافة الصورة', 'Photo added'));
            setTimeout(function () { albEdit(id); }, 250);
          });
        });
      }).catch(function () { toast(L('تعذر حفظ الصورة', 'Could not save the photo')); });
    });
  }
  function albEdit(id) {
    var p = (st.photos || []).filter(function (x) { return x.id === id; })[0]; if (!p) return;
    form(L('تفاصيل الصورة', 'Photo details'), [{ k: 'date', l: L('التاريخ', 'Date'), t: 'date' }, { k: 'km', l: L('قراءة العداد (كم)', 'Odometer (km)'), t: 'number' }, { k: 'note', l: L('ملاحظة: ما تعرضه الصورة؟', 'Note: what does the photo show?'), t: 'text' }], { date: p.date, km: p.km || '', note: p.note || '' }, function (o) { if (!o.date) return REQ(); p.date = o.date; p.km = nn(o.km) || ''; p.note = o.note; toast(L('تم الحفظ', 'Saved')); });
  }
  function albDel(id) {
    if (!confirm(L('حذف هذه الصورة من هذا الجهاز؟', 'Delete this photo from this device?'))) return;
    albOpen().then(function (c) { return c.delete('a-' + id); }).catch(function () {});
    st.photos = (st.photos || []).filter(function (x) { return x.id !== id; });
    save(); location.hash = '#/album'; render(); toast(L('تم حذف الصورة', 'Photo deleted'));
  }
  function albClear() {
    if (!confirm(L('مسح كل صور الألبوم من هذا الجهاز؟', 'Clear every album photo from this device?'))) return;
    if ('caches' in window) caches.delete(ALB).then(function () { albCache = null; albMB = 0; }).catch(function () {});
    st.photos = []; save(); render(); toast(L('تم مسح الألبوم', 'Album cleared'));
  }
  function albumView(id) {
    var c = car(), h = '<h1 class="pg">' + L('ألبوم الصور', 'Photo album') + '</h1>';
    if (!c) return shell(h + noCar(), 'tools');
    var ph = (st.photos || []).filter(function (x) { return x.car === c.id; }).sort(byDate);
    if (id) {
      var p = ph.filter(function (x) { return x.id === id; })[0];
      if (!p) return shell(h + '<p class="meta">' + L('الصورة غير موجودة.', 'Photo not found.') + '</p><div class="row"><a class="btn ghost" href="#/album">' + L('رجوع', 'Back') + '</a></div>', 'tools');
      return shell('<h1 class="pg">' + num(p.date) + '</h1><img class="albv" id="albv" data-id="' + esc(p.id) + '" alt="' + esc(p.note || L('صورة', 'Photo')) + '"><section class="card"><p class="meta" style="margin:0 0 8px">' + (p.km ? fmt(p.km) + KM() + ' · ' : '') + esc(p.note || L('بدون ملاحظة', 'No note')) + '</p><div class="row" style="margin:0"><button class="btn ghost sm" type="button" data-act="alb-edit:' + esc(p.id) + '">' + L('تعديل', 'Edit') + '</button><button class="btn ghost sm" type="button" data-act="alb-del:' + esc(p.id) + '">' + L('حذف', 'Delete') + '</button><a class="btn ghost sm" href="#/album">' + L('رجوع', 'Back') + '</a></div></section>', 'tools');
    }
    h += carPick();
    h += '<div class="row noprint" style="margin:0 0 10px"><label class="btn" style="cursor:pointer">' + L('إضافة صورة', 'Add photo') + '<input type="file" id="alb-add" accept="image/*" capture="environment" hidden></label><button class="btn ghost" type="button" data-act="alb-clear">' + L('مسح الألبوم', 'Clear album') + '</button></div>';
    h += '<section class="card"><div class="li" style="border:0;padding:0"><div class="g"><b>' + L('المساحة المستخدمة', 'Space used') + '</b><small id="albsz">' + albSzTxt() + '</small></div></div><div class="bar"><i id="albbar" style="width:0%"></i></div><p class="meta" style="font-size:.74rem;margin:6px 0 0">' + L('تُصغَّر الصور وتُحفظ على هذا الجهاز فقط، بحد أقصى ٦٠ م.ب. احذف القديم عند الحاجة.', 'Photos are resized and kept on this device only, capped at 60 MB. Delete old ones when needed.') + '</p></section>';
    h += ph.length ? '<div class="alb">' + ph.map(function (p) { return '<button class="albp" type="button" data-act="alb-open:' + esc(p.id) + '"><img data-alb="' + esc(p.id) + '" alt="' + esc(p.note || '') + '" loading="lazy"><span>' + num(p.date) + '</span></button>'; }).join('') + '</div>' : '<p class="meta">' + L('لا صور بعد. صوّر الإطارات أو خدشًا أو عطلًا قبل الإصلاح، مع التاريخ.', 'No photos yet. Photograph tyres, a scratch or a fault before repair, with the date.') + '</p>';
    return shell(h, 'tools');
  }
  /* fault assistant */
  function faultView(i) {
    var ar = st.lang === 'ar', h = '<h1 class="pg">' + L('مساعد الأعطال', 'Fault assistant') + '</h1><p class="meta">' + L('اختر العَرَض الذي تلاحظه لترى الأسباب المحتملة وأول ما تفحصه.', 'Pick the symptom you notice to see likely causes and what to check first.') + '</p>';
    h += '<div class="fx">' + NC_FAULTS.map(function (x, k) { return '<a href="#/fault/' + k + '" class="' + (String(k) === String(i) ? 'on' : '') + '">' + esc(ar ? x[0] : x[1]) + '</a>'; }).join('') + '</div>';
    if (i == null || i === '' || !NC_FAULTS[i]) { h += '<p class="meta ph">' + L('اختر عَرَضًا من الأعلى.', 'Choose a symptom above.') + '</p>'; return shell(h, 'tools'); }
    var F = NC_FAULTS[i];
    h += '<section class="card"><h2>' + esc(ar ? F[0] : F[1]) + '</h2>' + F[2].map(function (c) {
      var lv = c[0];
      return '<div style="margin:14px 0"><div class="li" style="border:0;padding:0"><div class="g"><b>' + esc(ar ? c[1] : c[2]) + '</b></div><span class="tag ' + (lv === 'stop' ? 'red' : lv === 'soon' ? 'amber' : 'green') + '">' + (lv === 'stop' ? L('توقف', 'Stop') : lv === 'soon' ? L('افحص قريبًا', 'Check soon') : L('راقب', 'Watch')) + '</span></div><ol class="fstep">' + (ar ? c[3] : c[4]).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>';
    }).join('') + '</section>';
    h += '<p class="meta ph">' + L('إرشاد عام وليس تشخيصًا. اتبع دليل سيارتك واذهب لفني موثوق إن تكرر العَرَض.', 'General guidance, not a diagnosis. Follow your car manual and see a trusted mechanic if the symptom repeats.') + '</p>';
    h += '<div class="row" style="margin-top:0"><a class="btn ghost" href="#/log/svc" data-act="add:svc">' + L('تسجيل صيانة', 'Log service') + '</a><a class="btn ghost" href="#/problems">' + L('أعطال شائعة', 'Common problems') + '</a><a class="btn ghost" href="#/shops" data-act="add:shops">' + L('ورشة أو عرض سعر', 'Workshop or quote') + '</a></div>';
    return shell(h, 'tools');
  }


  /* ---------- v0.8 people, sharing, fleet, eco points, buying guide ---------- */
  function drv(c) { return (c && c.drivers) || []; }
  function drvName(id) { var c = car(); if (!id || !c) return ''; var d = drv(c).filter(function (x) { return x.id === id; })[0]; return d ? d.name : ''; }
  function drvOpts() { var c = car(), o = [['', L('بدون', 'None')]]; drv(c).forEach(function (d) { o.push([d.id, d.name]); }); return o; }
  function drvField() { return drv(car()).length ? [{ k: 'by', l: L('السائق', 'Driver'), t: 'select', o: drvOpts() }] : []; }
  function drvForm(id) {
    var c = car(); if (!c) return;
    var d = drv(c).filter(function (x) { return x.id === id; })[0] || {};
    form(L('بيانات السائق', 'Driver details'), [{ k: 'name', l: L('الاسم', 'Name'), t: 'text' }, { k: 'phone', l: L('الهاتف', 'Phone'), t: 'tel' }, { k: 'lic', l: L('انتهاء الرخصة', 'Licence expiry'), t: 'date' }], { name: d.name || '', phone: d.phone || '', lic: d.lic || '' }, function (o) {
      if (!o.name) return L('اكتب الاسم', 'Enter a name');
      if (!c.drivers) c.drivers = [];
      if (id) { var t = c.drivers.filter(function (x) { return x.id === id; })[0]; t.name = o.name; t.phone = o.phone; t.lic = o.lic; }
      else c.drivers.push({ id: uid(), name: o.name, phone: o.phone, lic: o.lic });
      toast(L('تم الحفظ', 'Saved'));
    });
  }
  function drvDel(id) {
    var c = car(); if (!c) return;
    if (!confirm(L('حذف هذا السائق؟ سجلاته تبقى بدون اسم.', 'Remove this driver? Their records stay, without a name.'))) return;
    c.drivers = drv(c).filter(function (x) { return x.id !== id; });
    st.svc.concat(st.fuel, st.trips).forEach(function (x) { if (x.by === id) delete x.by; });
    save(); render();
  }
  function carPayload() {
    var c = car(); if (!c) return '';
    var e = ecg(), f = function (v, n) { return String(v == null ? '' : v).replace(/[|\n\r]/g, ' ').slice(0, n || 40); };
    return ['NILO1', f(c.name), f(c.plate, 12), f(c.year, 4), f(e.roadName, 24), f(e.roadPhone, 20), f(e.insurer, 24), f(e.insPhone, 20)].join('|');
  }
  function qrSvg(text, px) {
    if (!window.NiloQR) return '';
    var q = window.NiloQR.make(text); if (!q) return '';
    var qz = 3, n = q.size + qz * 2, d = '';
    for (var r = 0; r < q.size; r++) for (var c = 0; c < q.size; c++) if (q.m[r][c] === 1) d += 'M' + (c + qz) + ' ' + (r + qz) + 'h1v1h-1z';
    return '<svg class="qrsvg" viewBox="0 0 ' + n + ' ' + n + '" width="' + (px || 190) + '" height="' + (px || 190) + '" role="img" aria-label="QR"><rect width="' + n + '" height="' + n + '" fill="#fff"/><path d="' + d + '" fill="#0B1220"/></svg>';
  }
  function carExport() {
    var c = car(); if (!c) return;
    var o = { nilo: 'car', v: 1, at: today(), car: { name: c.name, plate: c.plate, year: c.year, odo: c.odo, tyre: c.tyre || {}, drivers: drv(c) }, svc: mine(st.svc), fuel: mine(st.fuel), exp: mine(st.exp), docs: mine(st.docs), trips: mine(st.trips), shops: mine(st.shops) };
    download('nilo-car-' + (c.plate || 'car').replace(/\s+/g, '-') + '.json', 'application/json', JSON.stringify(o, null, 1));
    toast(L('تم تصدير ملف السيارة', 'Car file exported'));
  }
  function carImport(f) {
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      var d; try { d = JSON.parse(rd.result); } catch (e) { toast(L('ملف غير صالح', 'Invalid file')); return; }
      if (!d || d.nilo !== 'car' || !d.car || !d.car.name) { toast(L('هذا ليس ملف سيارة من Nilo Cars', 'This is not a Nilo Cars car file')); return; }
      var id = uid(), nc = { id: id, name: d.car.name, plate: d.car.plate || '', year: d.car.year || '', odo: d.car.odo || '', tyre: d.car.tyre || {}, drivers: (d.car.drivers || []).map(function (x) { return { id: uid(), name: x.name, phone: x.phone, lic: x.lic }; }) };
      var dmap = {}; (d.car.drivers || []).forEach(function (x, i) { dmap[x.id] = nc.drivers[i] && nc.drivers[i].id; });
      st.cars.push(nc);
      [['svc', 'svc'], ['fuel', 'fuel'], ['exp', 'exp'], ['docs', 'docs'], ['trips', 'trips'], ['shops', 'shops']].forEach(function (p) {
        (d[p[0]] || []).forEach(function (x) { var y = JSON.parse(JSON.stringify(x)); y.id = uid(); y.car = id; if (y.by && dmap[y.by]) y.by = dmap[y.by]; else delete y.by; st[p[1]].push(y); });
      });
      save(); render(); toast(L('تمت إضافة السيارة: ', 'Car added: ') + nc.name);
    };
    rd.readAsText(f);
  }
  function peopleView() {
    var c = car(), h = '<h1 class="pg">' + L('السائقون والمشاركة', 'Drivers and sharing') + '</h1>';
    if (!c) return shell(h + noCar(), 'tools');
    h += carPick();
    var L2 = drv(c);
    h += '<section class="card"><div class="card-h"><h2 style="margin:0">' + L('من يسوق هذه السيارة', 'Who drives this car') + '</h2><button class="btn ghost sm" type="button" data-act="drv-add">' + L('إضافة', 'Add') + '</button></div>';
    h += L2.length ? L2.map(function (d) {
      var mineS = mine(st.svc).filter(function (x) { return x.by === d.id; }), mineF = mine(st.fuel).filter(function (x) { return x.by === d.id; });
      var spend = 0; mineS.forEach(function (x) { spend += nn(x.cost); }); mineF.forEach(function (x) { spend += nn(x.cost); });
      return '<div class="li"><div class="g"><b>' + esc(d.name) + '</b><small>' + (d.phone ? esc(d.phone) + ' · ' : '') + num(mineS.length + mineF.length) + L(' سجل · ', ' records · ') + money(spend) + (d.lic ? ' · ' + L('الرخصة ', 'licence ') + num(d.lic) : '') + '</small></div><button class="ib" type="button" data-act="drv-edit:' + esc(d.id) + '" aria-label="Edit">✎</button><button class="ib" type="button" data-act="drv-del:' + esc(d.id) + '" aria-label="Delete">✕</button></div>';
    }).join('') : '<p class="meta">' + L('أضف من يسوق السيارة، ثم اختر السائق عند تسجيل صيانة أو تعبئة لتعرف نصيب كل واحد.', 'Add who drives the car, then pick the driver when logging service or fuel to see each person\u2019s share.') + '</p>';
    h += '</section>';
    h += '<section class="card"><h2>' + L('بطاقة للمشاركة', 'A card to share') + '</h2><p class="meta">' + L('امسح الكود بكاميرا أي هاتف ليقرأ بيانات السيارة وأرقام الطوارئ. لا يحتاج إنترنت ولا حساب.', 'Scan the code with any phone camera to read the car details and emergency numbers. No internet and no account needed.') + '</p><div class="qrbox">' + qrSvg(carPayload(), 200) + '</div><textarea class="shs" id="shs" readonly rows="3">' + esc(carPayload()) + '</textarea><div class="row" style="margin-top:8px"><button class="btn ghost sm" type="button" data-act="emg-copy">' + L('نسخ النص', 'Copy text') + '</button><button class="btn ghost sm" type="button" data-act="car-exp">' + L('تصدير ملف السيارة', 'Export car file') + '</button></div></section>';
    h += '<section class="card"><h2>' + L('استقبال سيارة مشتركة', 'Receive a shared car') + '</h2><p class="meta">' + L('لو أرسل لك أحد ملف سيارة من التطبيق، استقبله هنا: يُضاف كسيارة جديدة مع سجلاتها، ولا يمس سياراتك.', 'If someone sends you a car file from the app, take it here: it is added as a new car with its records and never touches your own cars.') + '</p><label class="btn ghost" style="cursor:pointer">' + L('اختيار ملف', 'Choose file') + '<input type="file" id="car-imp" accept="application/json,.json" hidden></label></section>';
    return shell(h, 'tools');
  }
  function fleetView() {
    var h = '<h1 class="pg">' + L('الأسطول', 'Fleet') + '</h1>';
    if (!st.cars.length) return shell(h + noCar(), 'tools');
    var tot = { km: 0, spend: 0 };
    var rows = st.cars.map(function (c) {
      var T = totals(c), hs = healthScore(c), due = dueList(c).filter(function (d) { return d.lvl; })[0], k = odo(c);
      tot.km += k; tot.spend += T.all;
      return { c: c, k: k, all: T.all, perKm: T.perKm, score: hs.score, lvl: hs.lvl, due: due };
    });
    h += '<section class="card"><p class="meta" style="margin:0">' + L('كل سياراتك في جدول واحد: العداد والإنفاق ودرجة الصحة وأقرب موعد صيانة. اضغط على أي سيارة لتفتحها.', 'All your cars in one table: odometer, spend, health score and the nearest due item. Tap a car to open it.') + '</p></section>';
    h += rows.map(function (r) {
      return '<a class="card cont" href="#/" data-act="car-use:' + esc(r.c.id) + '"><div class="cont-t"><div class="eyebrow">' + (car() && car().id === r.c.id ? L('الحالية', 'Active') : L('اضغط للاختيار', 'Tap to switch')) + '</div><h3>' + esc(r.c.name) + (r.c.plate ? ' · ' + esc(r.c.plate) : '') + '</h3><small class="meta">' + fmt(r.k) + KM() + ' · ' + L('إنفاق ', 'spent ') + money(r.all) + (r.perKm ? ' · ' + L('تكلفة الكيلومتر ', 'per km ') + fmt(r.perKm, 2) : '') + '</small></div><div class="pbtn"><b>' + num(r.score) + '</b></div></a>' +
        (r.due ? '<p class="meta" style="margin:-6px 0 10px">' + L('أقرب موعد: ', 'Next due: ') + esc(typeName(NC_SERVICES, r.due.item.type)) + '</p>' : '');
    }).join('');
    h += '<section class="card"><h2>' + L('الإجمالي', 'Total') + '</h2>' + tbl([L('البند', 'Item'), L('القيمة', 'Value')], [[L('عدد السيارات', 'Cars'), num(st.cars.length)], [L('إجمالي الكيلومترات المسجلة', 'Total km recorded'), '<span class="nw" dir="ltr" style="unicode-bidi:plaintext">' + fmt(tot.km) + KM() + '</span>'], [L('إجمالي الإنفاق', 'Total spend'), '<span class="nw" dir="ltr" style="unicode-bidi:plaintext">' + money(tot.spend) + '</span>'], [L('متوسط الإنفاق للسيارة', 'Average spend per car'), '<span class="nw" dir="ltr" style="unicode-bidi:plaintext">' + money(tot.spend / st.cars.length) + '</span>']]) + '</section>';
    if (st.cars.length < 3) h += '<p class="meta ph">' + L('وضع الأسطول مفيد من ٣ سيارات فأكثر (أسرة أو عمل).', 'Fleet mode is most useful from three cars up (a family or a small business).') + '</p>';
    return shell(h, 'tools');
  }
  function ecoStats(c) {
    var rows = mine(st.fuel).sort(byDate).reverse(), fills = rows.filter(function (x) { return nn(x.l) > 0; });
    var out = { n: fills.length, avg: null, best: null, trend: null, km: 0, spend: 0 };
    var f = fuelStats(c); out.avg = f.avg || null;
    fills.forEach(function (x) { out.spend += nn(x.cost); });
    var kmS = fills.map(function (x) { return nn(x.km); }).filter(function (k) { return k > 0; });
    if (kmS.length > 1) out.km = Math.max.apply(null, kmS) - Math.min.apply(null, kmS);
    var per = [];
    for (var i = 1; i < fills.length; i++) { var d = nn(fills[i - 1].km) - nn(fills[i].km), l = nn(fills[i - 1].l); if (d > 0 && l > 0) per.push(l / d * 100); }
    if (per.length) { out.best = Math.min.apply(null, per); }
    if (per.length >= 6) { var first = per.slice(0, 3).reduce(function (a, b) { return a + b; }, 0) / 3, last = per.slice(-3).reduce(function (a, b) { return a + b; }, 0) / 3; out.trend = first > 0 ? (first - last) / first * 100 : null; }
    var ref = nn((st.eco || {}).ref) || 8;
    out.ref = ref; out.score = out.avg ? Math.max(0, Math.min(100, Math.round(100 - (out.avg - ref) * 8))) : null;
    out.points = fills.length * 5 + mine(st.svc).length * 10 + (st.photos || []).filter(function (p) { return p.car === c.id; }).length * 5 + (out.score && out.score >= 100 ? 50 : 0);
    return out;
  }
  function ecoView() {
    var c = car(), h = '<h1 class="pg">' + L('نقاط القيادة الاقتصادية', 'Eco driving points') + '</h1>';
    if (!c) return shell(h + noCar(), 'tools');
    h += carPick();
    var e = ecoStats(c), ph = (st.photos || []).filter(function (p) { return p.car === c.id; }).length;
    h += '<section class="card"><div class="card-h"><h2 style="margin:0">' + L('النقاط', 'Points') + '</h2><button class="btn ghost sm" type="button" data-act="eco-ref">' + L('المرجع', 'Reference') + '</button></div><div class="stats3"><div class="stat"><b>' + num(e.points) + '</b><span>' + L('نقطة', 'points') + '</span></div><div class="stat"><b>' + (e.score === null ? '—' : num(e.score)) + '</b><span>' + L('مؤشر الاقتصاد', 'eco score') + '</span></div><div class="stat"><b>' + (e.avg ? fmt(e.avg, 1) : '—') + '</b><span>L/100km</span></div></div>' +
      '<p class="meta" style="font-size:.76rem">' + L('المؤشر يقارن متوسط استهلاكك المسجل بمرجع تضبطه أنت (الآن ', 'The score compares your recorded average with a reference you set (now ') + num(e.ref) + L(' لتر/١٠٠ كم). ليس قياسًا من كمبيوتر السيارة ولا تقييمًا لأسلوب القيادة.', ' L/100 km). It is not a reading from the car computer and not a judgement of driving style.') + '</p></section>';
    var B = [
      ['f1', L('أول تعبئة', 'First fill'), e.n >= 1],
      ['f5', L('٥ تعبئات', 'Five fills'), e.n >= 5],
      ['f10', L('١٠ تعبئات', 'Ten fills'), e.n >= 10],
      ['k1', L('١٠٠٠ كم مسجلة', '1,000 km recorded'), e.km >= 1000],
      ['k5', L('٥٠٠٠ كم مسجلة', '5,000 km recorded'), e.km >= 5000],
      ['s3', L('٣ أعمال صيانة', 'Three service jobs'), mine(st.svc).length >= 3],
      ['p3', L('٣ صور موثقة', 'Three photos'), ph >= 3],
      ['tr', L('تحسّن ٥٪ في الاستهلاك', 'Consumption improved 5%'), e.trend !== null && e.trend >= 5],
      ['bs', L('أفضل من المرجع', 'Better than your reference'), e.score !== null && e.score >= 100]
    ];
    h += '<section class="card"><h2>' + L('الشارات', 'Badges') + '</h2><div class="bgs">' + B.map(function (b) { return '<div class="bg' + (b[2] ? ' on' : '') + '"><span>' + (b[2] ? '★' : '☆') + '</span><b>' + esc(b[1]) + '</b></div>'; }).join('') + '</div></section>';
    h += '<section class="card"><h2>' + L('من سجل الوقود', 'From your fuel log') + '</h2>' + (e.n ? tbl([L('البند', 'Item'), L('القيمة', 'Value')], [[L('عدد التعبئات', 'Fills'), num(e.n)], [L('أفضل تعبئة (أقل استهلاك)', 'Best fill (lowest use)'), e.best ? fmt(e.best, 1) + ' L/100km' : '—'], [L('الاتجاه مقابل أول ٣ تعبئات', 'Trend vs first three fills'), e.trend === null ? '—' : (e.trend >= 0 ? '-' : '+') + fmt(Math.abs(e.trend), 1) + '%'], [L('إجمالي الوقود', 'Fuel spend'), '<span class="nw" dir="ltr" style="unicode-bidi:plaintext">' + money(e.spend) + '</span>']]) : '<p class="meta">' + L('سجّل تعبئتين كاملتين على الأقل ليبدأ الحساب.', 'Log at least two full fills to start.') + '</p>') + '</section>';
    return shell(h, 'tools');
  }
  function ecoRef() { var r = nn((st.eco || {}).ref) || 8; form(L('مرجع الاستهلاك', 'Consumption reference'), [{ k: 'ref', l: L('لتر لكل ١٠٠ كم', 'Litres per 100 km'), t: 'number' }], { ref: r }, function (o) { var v = nn(o.ref); if (!(v > 0)) return L('أدخل رقمًا أكبر من صفر', 'Enter a number above zero'); st.eco = { ref: v }; toast(L('تم الحفظ', 'Saved')); }); }
  function buyGuideView() {
    var ar = st.lang === 'ar', h = '<h1 class="pg">' + L('دليل شراء سيارة مستعملة', 'Used-car buying guide') + '</h1><p class="meta">' + L('ترتيب عملي لما تفحصه وما تسأل عنه قبل أن تدفع.', 'A practical order for what to check and ask before you pay.') + '</p>';
    h += NC_BUYGUIDE.map(function (s) { return '<section class="card"><h2>' + esc(ar ? s[0] : s[1]) + '</h2><ol class="fstep">' + (ar ? s[2] : s[3]).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></section>'; }).join('');
    h += '<div class="row" style="margin-top:0"><a class="btn ghost" href="#/buy">' + L('قائمة الفحص', 'The checklist') + '</a><a class="btn ghost" href="#/resale">' + L('تقدير السعر', 'Resale estimate') + '</a><a class="btn ghost" href="#/library">' + L('المكتبة', 'Library') + '</a></div><p class="meta ph">' + L('إرشاد عام. اطلب فحصًا عند فني موثوق وراجع أوراق السيارة قبل الشراء.', 'General guidance. Get a trusted mechanic to inspect and check the car papers before buying.') + '</p>';
    return shell(h, 'tools');
  }

  /* ---------- how to: short silent walkthrough video + written steps ---------- */
  function howtoView() {
    var code = st.lang === 'ar' ? 'ar' : 'en';
    var steps = st.lang === 'ar' ? [
      'أضف سيارتك مرة واحدة: الاسم ورقم اللوحة وسنة الصنع وقراءة العداد.',
      'سجّل كل صيانة وتعبئة وقود ومصروف أولًا بأول من الشاشة الرئيسية أو من «السجل».',
      'يحسب التطبيق موعد الصيانة القادمة والمسافة المتبقية وتكلفة الكيلومتر من سجلاتك.',
      'افتح «أدوات» للقوائم والحاسبات والتقارير. كل بياناتك تبقى على جهازك.'
    ] : [
      'Add your car once: name, plate, year and current odometer.',
      'Log every service, fill-up and expense as it happens, from the home screen or the Log tab.',
      'The app works out the next service date and distance, and your cost per kilometre, from your own records.',
      'Open Tools for checklists, calculators and reports. Everything stays on your device.'
    ];
    var h = '<h1 class="pg ht-pg">' + L('دليل الاستخدام', 'How to use') + '</h1>';
    h += '<section class="card ht-card"><div class="ht-vid ht-soon"><img src="media/howto-' + code + '.jpg" width="540" height="880" alt="' + L('شاشة نايلو كارز', 'Nilo Cars home screen') + '">' +
      '<span class="ht-badge">' + L('قريب', 'Coming soon') + '</span></div>' +
      '<p class="ht-cap">' + L('فيديو الشرح قيد التسجيل وهينزل هنا قريب. لحد ساعتها، أربع خطوات تحت بتغطي التطبيق كله.', 'The walkthrough video is being recorded and will land here soon. Until then, the four steps below cover the whole app.') + '</p></section>';
    h += '<section class="card"><h2>' + L('أربع خطوات', 'Four steps') + '</h2><ol class="ht-steps">' +
      steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol></section>';
    return shell(h, 'more');
  }

  function render() {
    var r = route(), app = document.getElementById('app'), v = r[0], html;
    if (v === '') html = home(); else if (v === 'log') html = logView(r[1]); else if (v === 'docs') html = docsView(); else if (v === 'tools') html = toolsView();
    else if (v === 'calc') html = calcView(); else if (v === 'cmp') html = cmpView(); else if (v === 'buy' || v === 'sell') html = checkView(v);
    else if (v === 'lights') html = lightsView(); else if (v === 'problems') html = problemsView(); else if (v === 'report') html = reportView();
    else if (v === 'shops') html = shopsView(); else if (v === 'resale') html = resaleView(); else if (v === 'finance') html = financeView(); else if (v === 'tripplan') html = tripPlanView(); else if (v === 'emergency') html = emergencyView(); else if (v === 'cert') html = sheetView(); else if (v === 'album') html = albumView(r[1]); else if (v === 'fault') html = faultView(r[1]); else if (v === 'people') html = peopleView(); else if (v === 'fleet') html = fleetView(); else if (v === 'eco') html = ecoView(); else if (v === 'buyguide') html = buyGuideView(); else if (v === 'care') html = careView(); else if (v === 'trip') html = checkView('trip'); else if (v === 'library') html = libView(); else if (v === 'insights') html = insightsView(); else if (v === 'garage') html = garageView(); else if (v === 'more') html = moreView(); else if (v === 'about') html = aboutView(); else if (v === 'credits') html = creditsView(); else if (v === 'howto') html = howtoView(); else html = home();
    app.innerHTML = html; bind(); if (v === 'album') { albSize(); albPaint(); } window.scrollTo(0, 0);
  }
  function bind() {
    var g = function (id) { return document.getElementById(id); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-w]'), function (el) {
      var ev = function () { var p = el.getAttribute('data-w').split(':'); st.w[p[0]][p[1]] = el.value; save(); var t = g('w-' + p[0]); if (t) t.innerHTML = p[0] === 'res' ? resCalc(st.w.res) : p[0] === 'fin' ? finCalc(st.w.fin) : tripCalc(st.w.trip); };
      el.oninput = ev; el.onchange = ev;
    });
    if (g('libq')) g('libq').oninput = function () { libQ = this.value; libShown = 24; var t = g('libl'); if (t) t.innerHTML = libList(); };
    if (g('libmk')) g('libmk').onchange = function () { libMake = this.value; libShown = 24; var t = g('libl'); if (t) t.innerHTML = libList(); };
    if (g('liber')) g('liber').onchange = function () { libEra = this.value; libShown = 24; var t = g('libl'); if (t) t.innerHTML = libList(); };
    if (g('lp')) g('lp').onclick = function () { st.lang = st.lang === 'ar' ? 'en' : 'ar'; save(); setTitle(); render(); };
    if (g('ib')) g('ib').onclick = installNow;
    if (g('car-imp')) g('car-imp').onchange = function () { var f = this.files[0]; if (f) carImport(f); };
    if (g('alb-add')) g('alb-add').onchange = function () { var f = this.files[0]; if (f) albAdd(f); };
    if (g('upd-chk')) g('upd-chk').onclick = checkUpdates;
    if (g('upd-now')) g('upd-now').onclick = applyUpdate;
    if (updState) setUpd(updState);
    if (g('carsel')) g('carsel').onchange = function () { st.cur = this.value; save(); render(); };
    if (g('cur')) g('cur').oninput = function () { st.money = this.value || 'EGP'; save(); };
    if (g('notif')) g('notif').onchange = function () {
      var el = this;
      if (!el.checked) { st.notif = false; save(); return; }
      Notification.requestPermission().then(function (p) { st.notif = p === 'granted'; save(); if (p === 'granted') { toast(L('تم تفعيل الإشعارات', 'Notifications on')); notify(); } else { el.checked = false; render(); } });
    };
    if (g('bk-imp')) g('bk-imp').onchange = function () {
      var f = this.files[0]; if (!f) return; var rd = new FileReader();
      rd.onload = function () { try { var d = JSON.parse(rd.result); if (!d || !Array.isArray(d.cars)) throw 0; if (!confirm(L('استبدال بياناتك الحالية بالنسخة الاحتياطية؟', 'Replace your current data with this backup?'))) return; var b = blank(); for (var k in b) if (d[k] === undefined) d[k] = b[k]; st = d; save(); render(); toast(L('تمت الاستعادة', 'Restored')); } catch (e) { toast(L('ملف غير صالح', 'Invalid file')); } };
      rd.readAsText(f);
    };
    Array.prototype.forEach.call(document.querySelectorAll('[data-c]'), function (el) {
      el.oninput = function () {
        var p = el.getAttribute('data-c').split(':'); st.calc[p[0]][p[1]] = el.value; save();
        ['a', 'b'].forEach(function (s) { var t = g('coo-' + s); if (t) t.innerHTML = cooRes(coo(st.calc[s])); }); if (g('cmp-res')) g('cmp-res').innerHTML = cmpRes();
      };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-chk]'), function (el) {
      el.onchange = function () { var p = el.getAttribute('data-chk').split(':'); if (el.checked) st.chk[p[0]][p[1]] = 1; else delete st.chk[p[0]][p[1]]; save(); render(); };
    });
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null; if (!el) return;
    var p = el.getAttribute('data-act').split(':'), a = p[0];
    if (a === 'add' || a === 'edit' || a === 'del' || a === 'go') e.preventDefault();
    if (a === 'add') openColl(p[1]); else if (a === 'edit') openColl(p[1], p[2]); else if (a === 'del') delColl(p[1], p[2]);
    else if (a === 'go') location.hash = '#/' + p[1];
    else if (a === 'car-add') openCar(); else if (a === 'car-edit') openCar(p[1]); else if (a === 'car-del') delCar(p[1]);
    else if (a === 'car-use') { st.cur = p[1]; save(); render(); }
    else if (a === 'odo') { var c = car(); form(L('تحديث العداد', 'Update odometer'), [{ k: 'odo', l: L('قراءة العداد (كم)', 'Odometer (km)'), t: 'number' }], { odo: odo(c) }, function (o) { if (nn(o.odo) < odo(c)) return L('القراءة أقل من آخر قراءة مسجلة', 'Lower than the last recorded reading'); c.odo = nn(o.odo); toast(L('تم الحفظ', 'Saved')); }); }
    else if (a === 'chk-reset') { st.chk[p[1]] = {}; save(); render(); }
    else if (a === 'del-data') { if (!confirm(L('سيُحذف كل ما حفظته في هذا التطبيق من هذا الجهاز. هل تريد المتابعة؟', 'This deletes everything you saved in this app from this device. Continue?'))) return; try { localStorage.removeItem(KEY); } catch (err) {} location.reload(); }
    else if (a === 'libmore') { libShown += 24; var t = document.getElementById('libl'); if (t) t.innerHTML = libList(); }
    else if (a === 'libclear') { if ('caches' in window) caches.delete('nilo-cars-photos').then(function () { libMB = 0; var e = document.getElementById('libsz'); if (e) e.textContent = libSzTxt(); toast(L('تم مسح الصور المحفوظة', 'Saved photos cleared')); }); }
    else if (a === 'tyre') { e.preventDefault(); tyreForm(); }
    else if (a === 'budget') { e.preventDefault(); budgetForm(); }
    else if (a === 'calyr') { calYear += Number(p[1]); render(); }
    else if (a === 'cal') { e.preventDefault(); calSel = calSel === p[1] ? '' : p[1]; render(); }
    else if (a === 'emg-edit') { e.preventDefault(); emgForm(); } else if (a === 'emg-share') { e.preventDefault(); emgShare(); } else if (a === 'emg-copy') { e.preventDefault(); emgCopy(); }
    else if (a === 'alb-open') { e.preventDefault(); location.hash = '#/album/' + p[1]; } else if (a === 'alb-edit') { e.preventDefault(); albEdit(p[1]); } else if (a === 'alb-del') { e.preventDefault(); albDel(p[1]); } else if (a === 'alb-clear') { e.preventDefault(); albClear(); }
    else if (a === 'drv-add') { e.preventDefault(); drvForm(); } else if (a === 'drv-edit') { e.preventDefault(); drvForm(p[1]); } else if (a === 'drv-del') { e.preventDefault(); drvDel(p[1]); } else if (a === 'car-exp') { e.preventDefault(); carExport(); } else if (a === 'eco-ref') { e.preventDefault(); ecoRef(); }
    else if (a === 'print') window.print(); else if (a === 'csv') exportCsv();
    else if (a === 'bk-exp') { download('nilo-cars-backup-' + today() + '.json', 'application/json', JSON.stringify(st, null, 1)); toast(L('تم حفظ النسخة الاحتياطية', 'Backup saved')); }
    else if (a === 'prefill') {
      var cc = car(); if (!cc) { toast(L('أضف سيارة أولًا', 'Add a car first')); return; } var f = fuelStats(cc);
      if (f.avg) st.calc.a.cons = r1(f.avg); if (f.litres > 0 && f.cost > 0) st.calc.a.fuelP = r2(f.cost / f.litres);
      if (!f.avg && !(f.cost > 0)) { toast(L('لا توجد بيانات وقود كافية', 'Not enough fuel data')); return; } save(); render();
    }
  });
  addEventListener('hashchange', render);
  addEventListener('online', render); addEventListener('offline', render);
  render(); notify();
  if ('serviceWorker' in navigator) {
    addEventListener('load', function () { navigator.serviceWorker.register('sw.js').then(function (reg) { watchReg(reg); reg.update().catch(function () {}); }).catch(function () {}); });
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (refreshing) location.reload(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { notify(); navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update().catch(function () {}); }).catch(function () {}); } });
  }
  if (isIOS() && !standalone()) addEventListener('load', function () { setTimeout(installBanner, 6000); });
})();
