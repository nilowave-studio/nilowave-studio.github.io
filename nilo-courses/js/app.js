/* Nilo Courses v1.2.0 by Nilowave Studio. MIT. No accounts, no tracking: progress lives in this browser only. */
(function () {
  'use strict';
  var C = window.NILO_COURSES, V = window.NILO_VERSION, KEY = 'nilo-courses-v1';
  var STR = {
    en: { brand: 'Nilo Courses', eyebrow: 'Free courses by Nilowave', h: 'Learn at your own pace', sub: 'Watch the lessons, follow the key steps and tick them off. Your progress stays on this device.', start: 'Start course', resume: 'Resume', cont: 'Continue', lessons: 'lessons', of: 'of', done: 'completed', lesson: 'Lesson', summary: 'Summary', steps: 'Key steps', mark: 'I finished this lesson', prev: 'Previous', next: 'Next', back: 'All lessons', workbook: 'Free workbook', playlist: 'Open playlist on YouTube', watchYT: 'Watch on YouTube', offline: 'You are offline. The video needs a connection, but the summary and steps still work.', cert: 'Completion certificate', certLock: 'Finish all lessons to unlock your certificate.', certName: 'Your name (stays on this device)', print: 'Print or save as PDF', certTitle: 'Certificate of completion', certText: 'has completed the course', certNote: 'A personal record of course completion from Nilo Courses. It is not an accredited qualification.', reset: 'Reset progress', resetQ: 'Delete saved progress for this course on this device?', saved: 'Saved', apps: 'More from Nilowave', free: 'Free', more: 'More free courses will be added here.', videoLang: 'Lessons in', mit: 'Free and open source (MIT)', len: 'min', install: 'Install app', installHow: 'Install Nilo Courses', gotIt: 'Got it', installBanner: 'Install Nilo Courses on your home screen. It works offline.', later: 'Not now', ios1: 'In Safari, tap the Share button (the square with an arrow pointing up).', ios2: 'Scroll down and tap "Add to Home Screen".', ios3: 'Tap "Add" at the top. The app appears on your home screen.', gen1: 'Open the browser menu (three dots).', gen2: 'Tap "Install app" or "Add to Home screen".', gen3: 'Confirm. The app appears on your home screen.', updates: 'Updates', curVer: 'Current version', check: 'Check for updates', checking: 'Checking for updates...', latest: 'You have the latest version', avail: 'Update available', updNow: 'Update now', updErr: 'Could not check for updates', updWork: 'Updating...', whatsNew: "What's new",
      navHome: 'Home', navCourses: 'Courses', navSearch: 'Search', navProgress: 'Progress', navMore: 'More',
      keepGoing: 'Continue learning', upNext: 'Up next', startLearning: 'Start learning', yourProgress: 'Your progress', lessonsDone: 'lessons completed', overall: 'Overall progress', allCourses: 'All courses', searchPh: 'Search lessons: titles, summaries, steps...', searchHint: 'Search runs in both Arabic and English.', noResults: 'No lessons match. Try another word.', resultsFor: 'results for', certUnlocked: 'Certificate unlocked', certProgress: 'certificate progress', viewCert: 'View certificate', openCourse: 'Open course', aboutApp: 'About this app', aboutText: 'Free courses by Nilowave Studio. No accounts and no tracking: your progress lives only in this browser.', links: 'Links', welcome: 'Welcome to Nilo Courses', welcomeSub: 'Free courses by Nilowave Studio. Everything works on your device: no accounts, no tracking.', qaCert: 'Certificate', qaWorkbook: 'Free workbook', qaAbout: 'About & updates', niloApps: 'More from Nilowave', latestUpd: 'Latest update', browse: 'Browse', devBadge: 'Under development', follow: 'Follow Nilowave' },
    ar: { brand: 'Nilo Courses', eyebrow: 'دورات مجانية من Nilowave', h: 'تعلّم بالسرعة التي تناسبك', sub: 'شاهد الدروس واتبع الخطوات الأساسية وضع علامة عليها. يبقى تقدمك محفوظًا على هذا الجهاز.', start: 'ابدأ الدورة', resume: 'تابع من حيث توقفت', cont: 'متابعة', lessons: 'دروس', of: 'من', done: 'مكتمل', lesson: 'الدرس', summary: 'ملخص', steps: 'الخطوات الأساسية', mark: 'أنهيت هذا الدرس', prev: 'السابق', next: 'التالي', back: 'كل الدروس', workbook: 'الكتيّب المجاني', playlist: 'افتح قائمة التشغيل على يوتيوب', watchYT: 'شاهد على يوتيوب', offline: 'أنت غير متصل. الفيديو يحتاج اتصالًا، لكن الملخص والخطوات تعمل.', cert: 'شهادة إتمام', certLock: 'أنهِ كل الدروس لتفتح الشهادة.', certName: 'اسمك (يبقى على هذا الجهاز)', print: 'اطبع أو احفظ PDF', certTitle: 'شهادة إتمام', certText: 'أتمّ دورة', certNote: 'سجل شخصي لإتمام الدورة من Nilo Courses. وليست مؤهلًا معتمدًا.', reset: 'مسح التقدم', resetQ: 'حذف التقدم المحفوظ لهذه الدورة من هذا الجهاز؟', saved: 'تم الحفظ', apps: 'المزيد من Nilowave', free: 'مجاني', more: 'ستُضاف هنا دورات مجانية أخرى.', videoLang: 'لغة الدروس', mit: 'مجاني ومفتوح المصدر (MIT)', len: 'د', install: 'تثبيت التطبيق', installHow: 'تثبيت Nilo Courses', gotIt: 'فهمت', installBanner: 'ثبّت Nilo Courses على شاشتك الرئيسية. يعمل دون اتصال.', later: 'لاحقًا', ios1: 'في سفاري، اضغط زر المشاركة (مربع بداخله سهم لأعلى).', ios2: 'مرّر لأسفل واختر «إضافة إلى الشاشة الرئيسية».', ios3: 'اضغط «إضافة» في الأعلى، فيظهر التطبيق على شاشتك الرئيسية.', gen1: 'افتح قائمة المتصفح (النقاط الثلاث).', gen2: 'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', gen3: 'أكّد، فيظهر التطبيق على شاشتك الرئيسية.', updates: 'التحديثات', curVer: 'الإصدار الحالي', check: 'التحقق من التحديثات', checking: 'جارٍ التحقق من التحديثات...', latest: 'لديك أحدث إصدار', avail: 'تحديث متاح', updNow: 'حدّث الآن', updErr: 'تعذّر التحقق من التحديثات', updWork: 'جارٍ التحديث...', whatsNew: 'ما الجديد',
      navHome: 'الرئيسية', navCourses: 'الدورات', navSearch: 'البحث', navProgress: 'تقدمك', navMore: 'المزيد',
      keepGoing: 'تابع التعلم', upNext: 'التالي لك', startLearning: 'ابدأ التعلم', yourProgress: 'تقدمك', lessonsDone: 'درسًا مكتملًا', overall: 'التقدم الكلي', allCourses: 'كل الدورات', searchPh: 'ابحث في الدروس: العناوين والملخصات والخطوات...', searchHint: 'البحث يعمل بالعربية والإنجليزية معًا.', noResults: 'لا توجد دروس مطابقة. جرّب كلمة أخرى.', resultsFor: 'نتيجة لـ', certUnlocked: 'الشهادة مفتوحة', certProgress: 'تقدم الشهادة', viewCert: 'اعرض الشهادة', openCourse: 'افتح الدورة', aboutApp: 'عن هذا التطبيق', aboutText: 'دورات مجانية من Nilowave Studio. بدون حسابات وبدون تتبع: تقدمك محفوظ على هذا المتصفح فقط.', links: 'روابط', welcome: 'أهلًا بك في Nilo Courses', welcomeSub: 'دورات مجانية من Nilowave Studio. كل شيء يعمل على جهازك: بدون حسابات وبدون تتبع.', qaCert: 'الشهادة', qaWorkbook: 'الكتيّب المجاني', qaAbout: 'عن التطبيق والتحديثات', niloApps: 'المزيد من Nilowave', latestUpd: 'آخر تحديث', browse: 'تصفح', devBadge: 'قيد التطوير', follow: 'تابع Nilowave' }
  };
  var LINKS = [['Nilo Freelance', 'https://nilowave-studio.github.io/nilo-freelance/'], ['Nilo Finishes', 'https://nilowave-studio.github.io/nilo-finishes/'], ['Nilowave', 'https://nilowave.pages.dev/']];
  var SOCIALS = [['YouTube', 'https://www.youtube.com/@Nilowave'], ['Instagram', 'https://www.instagram.com/nilowave.studio/'], ['TikTok', 'https://www.tiktok.com/@nilowave.studio'], ['Gumroad', 'https://nilowave.gumroad.com/'], ['Payhip', 'https://payhip.com/Nilowave'], ['Ko-fi', 'https://ko-fi.com/nilowave']];
  var st = load();
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s) return s; } catch (e) {} return { lang: (navigator.language || '').indexOf('ar') === 0 ? 'ar' : 'en', p: {}, last: {}, name: '' }; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
  function t(k) { return STR[st.lang][k]; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return st.lang === 'ar' ? String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : String(n); }
  function pk(c) { return c.id + ':' + st.lang; }
  function done(c) { return st.p[pk(c)] || []; }
  function pct(c) { return Math.round(done(c).length / c.lessons.length * 100); }
  function toast(m) { var e = document.getElementById('toast'); e.textContent = m; e.className = 'toast on'; setTimeout(function () { e.className = 'toast'; }, 1400); }
  function route() { return location.hash.replace(/^#\/?/, '').split('/'); }

  /* Gold duotone SVG icons (stroke gold, soft gold layer). */
  function ic(name, sz) {
    sz = sz || 22;
    var P = {
      home: '<path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5" opacity=".45"/><path d="M9 21v-6h6v6"/>',
      book: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" opacity=".45"/><path d="M9 7h7M9 11h5"/>',
      search: '<circle cx="11" cy="11" r="7"/><circle cx="11" cy="11" r="3" opacity=".45"/><path d="M21 21l-4.35-4.35"/>',
      chart: '<path d="M3 3v18h18" opacity=".45"/><path d="M7 15l4-5 3 3 5-7"/><circle cx="7" cy="15" r="1.4" fill="#C9A24B" stroke="none"/><circle cx="11" cy="10" r="1.4" fill="#C9A24B" stroke="none"/><circle cx="14" cy="13" r="1.4" fill="#C9A24B" stroke="none"/><circle cx="19" cy="6" r="1.4" fill="#C9A24B" stroke="none"/>',
      more: '<circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2" opacity=".45"/><circle cx="19" cy="12" r="2"/>',
      play: '<circle cx="12" cy="12" r="9" opacity=".45"/><path d="M10 8.5l6 3.5-6 3.5z" fill="#C9A24B" stroke="none"/>',
      award: '<circle cx="12" cy="9" r="6"/><circle cx="12" cy="9" r="2.4" opacity=".45"/><path d="M8.6 14L7 22l5-3 5 3-1.6-8"/>',
      doc: '<path d="M7 2h7l5 5v13a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2z" opacity=".45"/><path d="M14 2v5h5M9 13h6M9 17h4"/>',
      chat: '<path d="M21 11.5a8.5 8.5 0 01-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1121 11.5z" opacity=".45"/><path d="M8.5 11.5h7M8.5 8.5h4"/>',
      wrench: '<path d="M14.7 6.3a4.5 4.5 0 015.6 5.6L12 20.2a2.1 2.1 0 01-3-3l8.3-8.3z" opacity=".45"/><path d="M14.7 6.3a4.5 4.5 0 00-5.9 5.9L3 18v3h3l5.8-5.8"/>',
      tag: '<path d="M20.6 13.4L11 3H4v7l9.6 10.4a2 2 0 002.8 0l4.2-4.2a2 2 0 000-2.8z" opacity=".45"/><circle cx="8" cy="7" r="1.6"/>',
      check: '<circle cx="12" cy="12" r="9" opacity=".45"/><path d="M8 12.5l2.7 2.7L16.5 9"/>',
      star: '<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" opacity=".45"/><path d="M12 7l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4L7.6 10.6l3.4-.5z"/>',
      down: '<path d="M12 3v12" opacity=".45"/><path d="M6 10l6 6 6-6"/><path d="M4 21h16"/>'
    };
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 24 24" fill="none" stroke="#C9A24B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.star) + '</svg>';
  }
  var LESSON_ICONS = ['chat', 'doc', 'wrench', 'search', 'tag', 'check', 'star', 'play'];

  /* Generated gold-duotone cover graphics. */
  function cover(cls, inner) {
    return '<svg class="' + (cls || 'cover') + '" viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17223d"/><stop offset="1" stop-color="#0d1526"/></linearGradient>' +
      '<radialGradient id="g2" cx="0.72" cy="0.28" r="0.5"><stop offset="0" stop-color="#e6c87a"/><stop offset="1" stop-color="#c9a24b" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="320" height="180" fill="url(#g1)"/><circle cx="230" cy="52" r="72" fill="url(#g2)"/><circle cx="230" cy="52" r="30" fill="#C9A24B"/>' +
      '<path d="M0 130c30-22 60-22 90 0s60 22 90 0 60-22 90 0 40 18 50 8v42H0z" fill="#C9A24B" opacity=".18"/>' +
      '<path d="M0 142c30-20 60-20 90 0s60 20 90 0 60-20 90 0 40 16 50 6" fill="none" stroke="#C9A24B" stroke-width="3" opacity=".8"/>' +
      '<path d="M0 156c30-18 60-18 90 0s60 18 90 0 60-18 90 0 40 14 50 4" fill="none" stroke="#C9A24B" stroke-width="2" opacity=".4"/>' +
      (inner || '') + '</svg>';
  }
  function courseCover(c) {
    return cover('cover', '<g transform="translate(26,22) scale(2.2)">' + ic('play', 24).replace('<svg width="22" height="22" viewBox="0 0 24 24"', '<svg width="24" height="24" viewBox="0 0 24 24"') + '</g>');
  }
  function lessonThumb(l, i) {
    var n = String(l.n);
    return cover('thumb', '<g transform="translate(22,20) scale(1.7)">' + ic(LESSON_ICONS[(i || 0) % LESSON_ICONS.length], 24).replace('<svg width="22" height="22" viewBox="0 0 24 24"', '<svg width="24" height="24" viewBox="0 0 24 24"') + '</g>' +
      '<text x="296" y="164" text-anchor="end" font-family="Cormorant Garamond, serif" font-size="64" font-weight="600" fill="#C9A24B" opacity=".85">' + n + '</text>');
  }

  function shell(body, active) {
    var l = st.lang;
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    var tabs = [['', 'home', t('navHome')], ['courses', 'book', t('navCourses')], ['search', 'search', t('navSearch')], ['progress', 'chart', t('navProgress')], ['more', 'more', t('navMore')]];
    var nav = '<nav class="bnav" aria-label="Main">' + tabs.map(function (x) {
      return '<a href="#/' + x[0] + '" class="' + (active === x[0] ? 'on' : '') + '">' + ic(x[1], 21) + '<span>' + x[2] + '</span></a>';
    }).join('') + '</nav>';
    return '<header class="top"><a class="brand" href="#/"><img src="icons/icon-192.png" alt="">' + t('brand') + '</a><span class="devb">' + t('devBadge') + '</span><span class="sp"></span>' +
      (standalone() ? '' : '<button class="btn sm" id="ib" type="button">' + t('install') + '</button>') + '<button class="langpill" id="lp" type="button" aria-label="Language">' + (l === 'ar' ? 'EN' : 'ع') + '</button></header>' +
      '<main class="wrap">' + (navigator.onLine ? '' : '<div class="offline noprint">' + t('offline') + '</div>') + body + '</main>' + nav;
  }

  function standalone() { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } }
  function isIOS() { var u = navigator.userAgent; return /iphone|ipad|ipod/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1); }
  var deferred = null, updState = '', refreshing = false;
  function updCard() {
    var log = (window.NILO_UPDATES || []).map(function (e) { return '<div class="upd-v"><b>v' + e.v + '</b> <small class="meta">' + e.date + '</small><ul class="steps">' + e[st.lang].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }).join('');
    return '<section class="card noprint updc"><div class="card-h"><h2 style="margin:0">' + t('updates') + '</h2><span class="chip gold">v' + V + '</span></div><div id="upd-status" class="upd" ' + (updState ? '' : 'hidden') + '></div>' +
      '<div class="row" style="margin-top:10px"><button class="btn ghost sm" id="upd-chk" type="button">' + t('check') + '</button><button class="btn sm" id="upd-now" type="button" hidden>' + t('updNow') + '</button></div>' +
      '<details class="updlog"><summary>' + t('whatsNew') + '</summary>' + log + '</details></section>';
  }
  function setUpd(s) {
    updState = s; var el = document.getElementById('upd-status'); if (!el) return;
    el.hidden = false; var now = document.getElementById('upd-now'); if (now) now.hidden = s !== 'available';
    var chk = document.getElementById('upd-chk'); if (chk) chk.disabled = s === 'checking' || s === 'updating';
    var m = { checking: ['checking', '…'], latest: ['latest', '✓'], available: ['avail', '●'], updating: ['updWork', '…'], error: ['updErr', '!'] }[s] || ['updErr', '!'];
    el.className = 'upd ' + s; el.innerHTML = '<span>' + m[1] + '</span> ' + t(m[0]);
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
    var b = document.createElement('div'); b.id = 'upd-banner'; b.className = 'banner above-nav';
    b.innerHTML = '<span>' + t('avail') + '</span><button class="btn sm" type="button">' + t('updNow') + '</button>';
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
      return reg.update().then(function () {
        setTimeout(function () { if (reg.waiting) updBanner(); else if (reg.installing) { /* statechange will fire */ } else setUpd('latest'); }, 1500);
      });
    }).catch(function () { setUpd('error'); });
  }
  function showSteps() {
    var ks = isIOS() ? ['ios1', 'ios2', 'ios3'] : ['gen1', 'gen2', 'gen3'];
    var m = document.createElement('div'); m.className = 'modal'; m.innerHTML = '<div class="mbox"><h3>' + t('installHow') + '</h3><ol class="steps">' + ks.map(function (k) { return '<li>' + t(k) + '</li>'; }).join('') + '</ol><button class="btn" type="button">' + t('gotIt') + '</button></div>';
    document.body.appendChild(m); m.querySelector('button').onclick = function () { m.remove(); };
  }
  function installNow() {
    var ib = document.getElementById('install-banner');
    if (deferred) { var d = deferred; deferred = null; d.prompt(); if (d.userChoice) d.userChoice.then(function (r) { if (r && r.outcome === 'accepted' && ib) ib.remove(); }); return; }
    if (ib) ib.remove(); showSteps();
  }
  function installBanner() {
    if (standalone() || document.getElementById('install-banner')) return;
    try { if (localStorage.getItem('nilo-courses-install-dismissed') === '1') return; } catch (e) {}
    var b = document.createElement('div'); b.id = 'install-banner'; b.className = 'banner above-nav';
    b.innerHTML = '<span>' + t('installBanner') + '</span><span class="row" style="margin:0"><button class="btn sm" data-i type="button">' + t('install') + '</button><button class="btn ghost sm" data-x type="button">' + t('later') + '</button></span>';
    document.body.appendChild(b);
    b.querySelector('[data-i]').onclick = installNow;
    b.querySelector('[data-x]').onclick = function () { try { localStorage.setItem('nilo-courses-install-dismissed', '1'); } catch (e) {} b.remove(); };
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; installBanner(); });
  addEventListener('appinstalled', function () { deferred = null; var b = document.getElementById('install-banner'); if (b) b.remove(); var i = document.getElementById('ib'); if (i) i.remove(); });

  function statCards() {
    var tot = 0, dn = 0;
    C.forEach(function (c) { tot += c.lessons.length; dn += done(c).length; });
    var p = tot ? Math.round(dn / tot * 100) : 0;
    return '<div class="stats3"><div class="stat"><div class="ic">'+ic('check',20)+'</div><b>' + num(dn) + '</b><span>' + t('lessonsDone') + '</span></div>' +
      '<div class="stat"><div class="ic">'+ic('chart',20)+'</div><b>' + num(p) + '%</b><span>' + t('overall') + '</span></div>' +
      '<div class="stat"><div class="ic">'+ic('award',20)+'</div><b>' + num(p) + '%</b><span>' + t('certProgress') + '</span></div></div>';
  }
  function continueCard() {
    var best = null;
    C.forEach(function (c) { var k = pk(c), d = done(c).length, n = c.lessons.length;
      if (d > 0 && d < n) { var nx = st.last[k] || (d + 1); if (nx > n) nx = d + 1; best = { c: c, n: nx }; }
      else if (d === 0 && !best) best = { c: c, n: 1 }; });
    if (!best) { var c0 = C[0]; return '<a class="card cont" href="#/course/' + c0.id + '"><div class="cont-t"><div class="eyebrow">' + t('keepGoing') + '</div><h3>' + esc(c0.title[st.lang]) + '</h3><p class="meta">' + t('upNext') + ': ' + esc(c0.lessons[0][st.lang].title) + '</p></div><span class="btn sm">' + t('startLearning') + '</span></a>'; }
    var l = best.c.lessons[best.n - 1];
    return '<a class="card cont" href="#/course/' + best.c.id + '/' + best.n + '"><div class="cont-t"><div class="eyebrow">' + t('keepGoing') + '</div><h3>' + esc(best.c.title[st.lang]) + '</h3><p class="meta">' + t('upNext') + ': ' + t('lesson') + ' ' + num(best.n) + ' · ' + esc(l[st.lang].title) + '</p><div class="bar"><i style="width:' + pct(best.c) + '%"></i></div></div><span class="pbtn">' + ic('play', 34) + '</span></a>';
  }
  function courseCard(c) {
    var d = done(c).length, n = c.lessons.length;
    return '<article class="card cc"><a class="cc-img" href="#/course/' + c.id + '">' + courseCover(c) + '<span class="free-tag">' + t('free') + '</span></a>' +
      '<div class="cc-b"><h2>' + esc(c.title[st.lang]) + '</h2><p class="meta">' + esc(c.desc[st.lang]) + '</p>' +
      '<div class="bar"><i style="width:' + pct(c) + '%"></i></div><div class="meta">' + num(d) + ' ' + t('of') + ' ' + num(n) + ' ' + t('done') + '</div>' +
      '<div class="row"><a class="btn" href="#/course/' + c.id + '/' + (d ? (st.last[pk(c)] || 1) : 1) + '">' + (d ? t('resume') : t('start')) + '</a><a class="btn ghost" href="#/course/' + c.id + '">' + t('openCourse') + '</a></div></div></article>';
  }

  function home() {
    var c0 = C[0];
    var h = '<section class="hero"><div class="hero-c">' + cover('hero-g') + '<div class="hero-t"><div class="eyebrow">' + t('eyebrow') + '</div><h1>' + t('welcome') + '</h1><p>' + t('welcomeSub') + '</p></div></div></section>';
    h += '<div class="qsearch"><a href="#/search">' + ic('search', 20) + '<span>' + t('searchPh') + '</span></a></div>';
    var tiles = [
      ['courses', 'book', t('navCourses')],
      ['search', 'search', t('navSearch')],
      ['progress', 'chart', t('navProgress')],
      ['course/' + c0.id + '/cert', 'award', t('qaCert')]
    ];
    h += '<div class="tiles">' + tiles.map(function (x) {
      return '<a class="tile" href="#/' + x[0] + '"><span class="tile-ic">' + ic(x[1], 26) + '</span><b>' + x[2] + '</b></a>';
    }).join('') + '<a class="tile" href="' + c0.workbook[st.lang] + '" target="_blank" rel="noopener"><span class="tile-ic">' + ic('down', 26) + '</span><b>' + t('qaWorkbook') + '</b></a></div>';
    h += '<h2 class="sec">' + t('niloApps') + '</h2><div class="lnks cards-l">' + LINKS.map(function (x) { return '<a class="appr" href="' + x[1] + '" target="_blank" rel="noopener"><span class="tile-ic">' + ic('star', 20) + '</span><b>' + x[0] + '</b></a>'; }).join('') + '</div>';
    var last = (window.NILO_UPDATES || [])[0];
    h += '<a class="card cont" href="#/more" style="margin-top:16px"><div class="cont-t"><div class="eyebrow">' + t('qaAbout') + '</div><h3>' + t('updates') + ' · v' + V + '</h3>' + (last ? '<p class="meta">' + t('latestUpd') + ': ' + esc(last[st.lang][0]) + '</p>' : '') + '</div><span class="pbtn">' + ic('more', 26) + '</span></a>';
    return shell(h, '');
  }
  function courses() {
    var h = '<h1 class="pg">' + t('navCourses') + '</h1>' + C.map(courseCard).join('') + '<p class="meta">' + t('more') + '</p>';
    return shell(h, 'courses');
  }
  function searchView(q) {
    q = (q || '').trim();
    var h = '<h1 class="pg">' + t('navSearch') + '</h1><input class="txt big" id="q" type="search" placeholder="' + esc(t('searchPh')) + '" value="' + esc(q) + '"><p class="meta">' + t('searchHint') + '</p>';
    if (q) {
      var needle = q.toLowerCase(), res = [];
      C.forEach(function (c) {
        c.lessons.forEach(function (l) {
          ['ar', 'en'].forEach(function (lg) {
            var L = l[lg], hay = (L.title + ' ' + L.summary + ' ' + L.steps.join(' ')).toLowerCase();
            if (hay.indexOf(needle) > -1 && !res.some(function (x) { return x.l === l; })) res.push({ c: c, l: l });
          });
        });
      });
      h += '<p class="meta"><b>' + num(res.length) + '</b> ' + t('resultsFor') + ' «' + esc(q) + '»</p>';
      if (!res.length) h += '<div class="card"><p>' + t('noResults') + '</p></div>';
      else h += res.map(function (x) {
        var i = x.c.lessons.indexOf(x.l), L = x.l[st.lang];
        return '<a class="sres" href="#/course/' + x.c.id + '/' + x.l.n + '"><span class="sres-t">' + lessonThumb(x.l, i) + '</span><span class="sres-b"><b>' + esc(L.title) + '</b><small>' + esc(x.c.title[st.lang]) + ' · ' + t('lesson') + ' ' + num(x.l.n) + '</small><small class="meta">' + esc(L.summary.slice(0, 110)) + '…</small></span></a>';
      }).join('');
    }
    return shell(h, 'search');
  }
  function progressView() {
    var h = '<h1 class="pg">' + t('yourProgress') + '</h1>' + statCards();
    C.forEach(function (c) {
      var d = done(c).length, n = c.lessons.length, full = d === n;
      h += '<div class="card"><div class="card-h"><h2>' + esc(c.title[st.lang]) + '</h2>' + (full ? '<span class="chip gold">' + t('certUnlocked') + '</span>' : '') + '</div>' +
        '<div class="bar"><i style="width:' + pct(c) + '%"></i></div><div class="meta">' + num(d) + ' ' + t('of') + ' ' + num(n) + ' ' + t('done') + ' · ' + pct(c) + '%</div>' +
        '<div class="row"><a class="btn ghost" href="#/course/' + c.id + '/cert">' + (full ? t('viewCert') : t('cert')) + '</a><a class="btn ghost" href="#/course/' + c.id + '">' + t('openCourse') + '</a></div></div>';
    });
    return shell(h, 'progress');
  }
  function moreView() {
    var h = '<h1 class="pg">' + t('navMore') + '</h1>';
    h += '<section class="card"><h2>' + t('aboutApp') + '</h2><p class="meta">' + t('aboutText') + '</p><p class="meta">v' + V + ' · ' + t('mit') + '</p><div class="eyebrow" style="margin:12px 0 8px">' + t('follow') + '</div><div class="soc-row">' + SOCIALS.map(function (x) { return '<a class="socchip" href="' + x[1] + '" target="_blank" rel="noopener">' + ic('star', 16) + '<span>' + x[0] + '</span></a>'; }).join('') + '</div></section>';
    h += updCard();
    h += '<section class="card"><h2>' + t('links') + '</h2><div class="lnks">' + LINKS.map(function (x) { return '<a href="' + x[1] + '">' + x[0] + '</a>'; }).join('') + '</div></section>';
    return shell(h, 'more');
  }

  function course(c) {
    var D = done(c), h = '<p class="noprint"><a href="#/courses">← ' + t('navCourses') + '</a></p>' +
      '<div class="card cc">' + courseCover(c) + '<div class="cc-b"><div class="eyebrow">' + t('free') + '</div><h1>' + esc(c.title[st.lang]) + '</h1><p class="meta">' + esc(c.desc[st.lang]) + '</p>' +
      '<div class="bar"><i style="width:' + pct(c) + '%"></i></div><div class="meta">' + num(D.length) + ' ' + t('of') + ' ' + num(c.lessons.length) + ' ' + t('done') + ' · ' + pct(c) + '%</div></div></div>' +
      '<div class="card"><ul class="lessons">' + c.lessons.map(function (l, i) {
        var dn = D.indexOf(l.n) > -1;
        return '<li class="' + (dn ? 'done' : '') + '"><a href="#/course/' + c.id + '/' + l.n + '"><span class="lth">' + lessonThumb(l, i) + '</span><span class="lt">' + esc(l[st.lang].title) + '<small>' + t('lesson') + ' ' + num(l.n) + (dn ? ' · ✓' : '') + '</small></span></a></li>';
      }).join('') + '</ul></div><div class="row"><a class="btn" href="#/course/' + c.id + '/' + (st.last[pk(c)] || 1) + '">' + (D.length ? t('resume') : t('start')) + '</a>' +
      '<a class="btn ghost" href="' + c.workbook[st.lang] + '" target="_blank" rel="noopener">' + t('workbook') + '</a>' +
      '<a class="btn ghost" href="#/course/' + c.id + '/cert">' + t('cert') + '</a></div>' +
      '<div class="row noprint"><a href="' + c.playlist[st.lang] + '" target="_blank" rel="noopener">' + t('playlist') + '</a></div>' +
      (D.length ? '<div class="row noprint"><button class="btn ghost sm" data-reset="' + c.id + '">' + t('reset') + '</button></div>' : '');
    return shell(h, 'courses');
  }

  function lesson(c, n) {
    var l = c.lessons[n - 1]; if (!l) return home();
    st.last[pk(c)] = n; save();
    var L = l[st.lang], dn = done(c).indexOf(n) > -1, vid = l.yt[st.lang];
    var h = '<p class="noprint"><a href="#/course/' + c.id + '">← ' + t('back') + '</a></p><div class="eyebrow">' + esc(c.title[st.lang]) + ' · ' + t('lesson') + ' ' + num(n) + ' ' + t('of') + ' ' + num(c.lessons.length) + '</div><h1>' + esc(L.title) + '</h1>' +
      '<div class="bar"><i style="width:' + pct(c) + '%"></i></div>' +
      '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + vid + '?rel=0&modestbranding=1" title="' + esc(L.title) + '" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
      '<p class="meta"><a href="https://youtu.be/' + vid + '" target="_blank" rel="noopener">' + t('watchYT') + '</a></p>' +
      '<div class="card"><h3>' + t('summary') + '</h3><p>' + esc(L.summary) + '</p><h3>' + t('steps') + '</h3><ul class="steps">' + L.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' + (L.note ? '<p class="meta">' + esc(L.note) + '</p>' : '') + '</div>' +
      '<label class="chk"><input type="checkbox" id="dn" ' + (dn ? 'checked' : '') + '><span>' + t('mark') + '</span></label>' +
      '<div class="nav2">' + (n > 1 ? '<a class="btn ghost" href="#/course/' + c.id + '/' + (n - 1) + '">' + t('prev') + '</a>' : '<span></span>') +
      (n < c.lessons.length ? '<a class="btn" href="#/course/' + c.id + '/' + (n + 1) + '">' + t('next') + '</a>' : '<a class="btn" href="#/course/' + c.id + '/cert">' + t('cert') + '</a>') + '</div>';
    return shell(h, 'courses');
  }

  function cert(c) {
    var ok = done(c).length === c.lessons.length, d = new Date().toLocaleDateString(st.lang === 'ar' ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
    var h = '<p class="noprint"><a href="#/course/' + c.id + '">← ' + t('back') + '</a></p><h1 class="noprint">' + t('cert') + '</h1>';
    if (!ok) return shell(h + '<div class="card"><p>' + t('certLock') + '</p><div class="bar"><i style="width:' + pct(c) + '%"></i></div><a class="btn" href="#/course/' + c.id + '/' + (st.last[pk(c)] || 1) + '">' + t('resume') + '</a></div>', 'progress');
    h += '<div class="card noprint"><label class="meta" for="nm">' + t('certName') + '</label><br><input class="txt" id="nm" value="' + esc(st.name || '') + '" maxlength="60"></div>' +
      '<div class="cert"><img src="icons/icon-192.png" alt=""><h1>' + t('certTitle') + '</h1><p>' + (st.lang === 'ar' ? 'تشهد Nilowave Studio بأن' : 'Nilowave Studio certifies that') + '</p><div class="who" id="who">' + esc(st.name || '…') + '</div><p>' + t('certText') + '</p><h2>' + esc(c.title[st.lang]) + '</h2><p>' + num(c.lessons.length) + ' ' + t('lessons') + '<br>' + d + '</p><p class="small">' + t('certNote') + '<br>nilowave.pages.dev</p></div>' +
      '<div class="row noprint"><button class="btn" id="pr">' + t('print') + '</button></div>';
    return shell(h, 'progress');
  }

  function render() {
    var r = route(), h, c = null;
    if (!r[0]) h = home();
    else if (r[0] === 'courses') h = courses();
    else if (r[0] === 'search') h = searchView(decodeURIComponent(r[1] || ''));
    else if (r[0] === 'progress') h = progressView();
    else if (r[0] === 'more') h = moreView();
    else if (r[0] === 'course' && r[1]) {
      c = C.filter(function (x) { return x.id === r[1]; })[0];
      if (!c) h = home();
      else if (!r[2]) h = course(c);
      else if (r[2] === 'cert') h = cert(c);
      else h = lesson(c, parseInt(r[2], 10));
    } else {
      /* legacy links: #/<courseid>/... */
      c = C.filter(function (x) { return x.id === r[0]; })[0];
      if (!c) h = home();
      else if (!r[1]) h = course(c);
      else if (r[1] === 'cert') h = cert(c);
      else h = lesson(c, parseInt(r[1], 10));
    }
    document.getElementById('app').innerHTML = h;
    if (r[0] !== 'search') window.scrollTo(0, 0);
    bind(c, r);
  }
  function bind(c, r) {
    var lp = document.getElementById('lp'); if (lp) lp.onclick = function () { st.lang = st.lang === 'ar' ? 'en' : 'ar'; save(); render(); };
    var q = document.getElementById('q');
    if (q) { var tm; q.addEventListener('input', function () { clearTimeout(tm); tm = setTimeout(function () { location.hash = '#/search/' + encodeURIComponent(q.value); }, 250); }); if (route()[0] === 'search' && !q.value) q.focus(); }
    var dn = document.getElementById('dn');
    if (dn) dn.onchange = function () { var k = pk(c), n = parseInt(r[2] || r[1], 10), a = st.p[k] || []; a = a.filter(function (x) { return x !== n; }); if (dn.checked) a.push(n); st.p[k] = a.sort(function (x, y) { return x - y; }); save(); toast(t('saved')); var b = document.querySelector('.bar>i'); if (b) b.style.width = pct(c) + '%'; };
    var nm = document.getElementById('nm'); if (nm) nm.oninput = function () { st.name = nm.value; save(); document.getElementById('who').textContent = nm.value || '…'; };
    var ib = document.getElementById('ib'); if (ib) ib.onclick = installNow;
    var uc = document.getElementById('upd-chk'); if (uc) uc.onclick = checkUpdates;
    var un = document.getElementById('upd-now'); if (un) un.onclick = applyUpdate;
    if (updState) setUpd(updState);
    var pr = document.getElementById('pr'); if (pr) pr.onclick = function () { window.print(); };
    var rs = document.querySelector('[data-reset]'); if (rs) rs.onclick = function () { if (confirm(t('resetQ'))) { delete st.p[pk(c)]; delete st.last[pk(c)]; save(); render(); } };
  }
  addEventListener('hashchange', render);
  addEventListener('online', render); addEventListener('offline', render);
  render();
  if ('serviceWorker' in navigator) {
    addEventListener('load', function () { navigator.serviceWorker.register('sw.js').then(function (reg) { watchReg(reg); reg.update().catch(function () {}); }).catch(function () {}); });
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (refreshing) location.reload(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update().catch(function () {}); }).catch(function () {}); });
  }
  if (isIOS() && !standalone()) addEventListener('load', function () { setTimeout(installBanner, 6000); });
})();
