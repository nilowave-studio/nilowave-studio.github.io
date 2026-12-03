/* Nilo Courses v1.1.0 by Nilowave Studio. MIT. No accounts, no tracking: progress lives in this browser only. */
(function () {
  'use strict';
  var C = window.NILO_COURSES, V = window.NILO_VERSION, KEY = 'nilo-courses-v1';
  var STR = {
    en: { brand: 'Nilo Courses', eyebrow: 'Free courses by Nilowave', h: 'Learn at your own pace', sub: 'Watch the lessons, follow the key steps and tick them off. Your progress stays on this device.', start: 'Start course', resume: 'Resume', cont: 'Continue', lessons: 'lessons', of: 'of', done: 'completed', lesson: 'Lesson', summary: 'Summary', steps: 'Key steps', mark: 'I finished this lesson', prev: 'Previous', next: 'Next', back: 'All lessons', workbook: 'Free workbook', playlist: 'Open playlist on YouTube', watchYT: 'Watch on YouTube', offline: 'You are offline. The video needs a connection, but the summary and steps still work.', cert: 'Completion certificate', certLock: 'Finish all lessons to unlock your certificate.', certName: 'Your name (stays on this device)', print: 'Print or save as PDF', certTitle: 'Certificate of completion', certText: 'has completed the course', certNote: 'A personal record of course completion from Nilo Courses. It is not an accredited qualification.', reset: 'Reset progress', resetQ: 'Delete saved progress for this course on this device?', saved: 'Saved', apps: 'More from Nilowave', free: 'Free', more: 'More free courses will be added here.', videoLang: 'Lessons in', mit: 'Free and open source (MIT)', len: 'min', install: 'Install app', installHow: 'Install Nilo Courses', gotIt: 'Got it', installBanner: 'Install Nilo Courses on your home screen. It works offline.', later: 'Not now', ios1: 'In Safari, tap the Share button (the square with an arrow pointing up).', ios2: 'Scroll down and tap "Add to Home Screen".', ios3: 'Tap "Add" at the top. The app appears on your home screen.', gen1: 'Open the browser menu (three dots).', gen2: 'Tap "Install app" or "Add to Home screen".', gen3: 'Confirm. The app appears on your home screen.', updates: 'Updates', curVer: 'Current version', check: 'Check for updates', checking: 'Checking for updates...', latest: 'You have the latest version', avail: 'Update available', updNow: 'Update now', updErr: 'Could not check for updates', updWork: 'Updating...', whatsNew: "What's new" },
    ar: { brand: 'Nilo Courses', eyebrow: 'دورات مجانية من Nilowave', h: 'تعلّم بالسرعة التي تناسبك', sub: 'شاهد الدروس واتبع الخطوات الأساسية وضع علامة عليها. يبقى تقدمك محفوظًا على هذا الجهاز.', start: 'ابدأ الدورة', resume: 'تابع من حيث توقفت', cont: 'متابعة', lessons: 'دروس', of: 'من', done: 'مكتمل', lesson: 'الدرس', summary: 'ملخص', steps: 'الخطوات الأساسية', mark: 'أنهيت هذا الدرس', prev: 'السابق', next: 'التالي', back: 'كل الدروس', workbook: 'الكتيّب المجاني', playlist: 'افتح قائمة التشغيل على يوتيوب', watchYT: 'شاهد على يوتيوب', offline: 'أنت غير متصل. الفيديو يحتاج اتصالًا، لكن الملخص والخطوات تعمل.', cert: 'شهادة إتمام', certLock: 'أنهِ كل الدروس لتفتح الشهادة.', certName: 'اسمك (يبقى على هذا الجهاز)', print: 'اطبع أو احفظ PDF', certTitle: 'شهادة إتمام', certText: 'أتمّ دورة', certNote: 'سجل شخصي لإتمام الدورة من Nilo Courses. وليست مؤهلًا معتمدًا.', reset: 'مسح التقدم', resetQ: 'حذف التقدم المحفوظ لهذه الدورة من هذا الجهاز؟', saved: 'تم الحفظ', apps: 'المزيد من Nilowave', free: 'مجاني', more: 'ستُضاف هنا دورات مجانية أخرى.', videoLang: 'لغة الدروس', mit: 'مجاني ومفتوح المصدر (MIT)', len: 'د', install: 'تثبيت التطبيق', installHow: 'تثبيت Nilo Courses', gotIt: 'فهمت', installBanner: 'ثبّت Nilo Courses على شاشتك الرئيسية. يعمل دون اتصال.', later: 'لاحقًا', ios1: 'في سفاري، اضغط زر المشاركة (مربع بداخله سهم لأعلى).', ios2: 'مرّر لأسفل واختر «إضافة إلى الشاشة الرئيسية».', ios3: 'اضغط «إضافة» في الأعلى، فيظهر التطبيق على شاشتك الرئيسية.', gen1: 'افتح قائمة المتصفح (النقاط الثلاث).', gen2: 'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', gen3: 'أكّد، فيظهر التطبيق على شاشتك الرئيسية.', updates: 'التحديثات', curVer: 'الإصدار الحالي', check: 'التحقق من التحديثات', checking: 'جارٍ التحقق من التحديثات...', latest: 'لديك أحدث إصدار', avail: 'تحديث متاح', updNow: 'حدّث الآن', updErr: 'تعذّر التحقق من التحديثات', updWork: 'جارٍ التحديث...', whatsNew: 'ما الجديد' }
  };
  var LINKS = [['Nilo Freelance', 'https://nilowave-studio.github.io/nilo-freelance/'], ['Nilo Finishes', 'https://nilowave-studio.github.io/nilo-finishes/'], ['Nilowave', 'https://nilowave.pages.dev/']];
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
  function route() { var h = location.hash.replace(/^#\/?/, '').split('/'); return h; }
  function go(h) { location.hash = '#/' + h; }

  function shell(body) {
    var l = st.lang, other = l === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    return '<header class="top"><a class="brand" href="#/"><img src="icons/icon-192.png" alt="">' + t('brand') + '</a><span class="sp"></span>' +
      (standalone() ? '' : '<button class="btn sm" id="ib" type="button">' + t('install') + '</button>') + '<div class="sw" role="group" aria-label="Language"><button data-lang="ar" class="' + (l === 'ar' ? 'on' : '') + '">عربي</button><button data-lang="en" class="' + (l === 'en' ? 'on' : '') + '">EN</button></div></header>' +
      '<main class="wrap">' + (navigator.onLine ? '' : '<div class="offline noprint">' + t('offline') + '</div>') + body +
      '<footer class="foot"><b>' + t('apps') + ':</b>' + LINKS.map(function (x) { return '<a href="' + x[1] + '">' + x[0] + '</a>'; }).join('') + '<span>' + t('mit') + ' · v' + V + '</span></footer></main>';
  }

  function standalone() { try { return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; } catch (e) { return false; } }
  function isIOS() { var u = navigator.userAgent; return /iphone|ipad|ipod/i.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1); }
  var deferred = null, updState = '', refreshing = false;
  function updCard() {
    var log = (window.NILO_UPDATES || []).map(function (e) { return '<div class="upd-v"><b>v' + e.v + '</b> <small class="meta">' + e.date + '</small><ul class="steps">' + e[st.lang].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div>'; }).join('');
    return '<section class="card noprint"><h2>' + t('updates') + '</h2><p class="meta">' + t('curVer') + ': <b>v' + V + '</b></p><div id="upd-status" class="upd" ' + (updState ? '' : 'hidden') + '></div>' +
      '<div class="row"><button class="btn ghost sm" id="upd-chk" type="button">' + t('check') + '</button><button class="btn sm" id="upd-now" type="button" hidden>' + t('updNow') + '</button></div>' +
      '<h3 style="margin-top:14px">' + t('whatsNew') + '</h3>' + log + '</section>';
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
    var b = document.createElement('div'); b.id = 'upd-banner'; b.className = 'banner';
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
    var b = document.createElement('div'); b.id = 'install-banner'; b.className = 'banner';
    b.innerHTML = '<span>' + t('installBanner') + '</span><span class="row" style="margin:0"><button class="btn sm" data-i type="button">' + t('install') + '</button><button class="btn ghost sm" data-x type="button">' + t('later') + '</button></span>';
    document.body.appendChild(b);
    b.querySelector('[data-i]').onclick = installNow;
    b.querySelector('[data-x]').onclick = function () { try { localStorage.setItem('nilo-courses-install-dismissed', '1'); } catch (e) {} b.remove(); };
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; installBanner(); });
  addEventListener('appinstalled', function () { deferred = null; var b = document.getElementById('install-banner'); if (b) b.remove(); var i = document.getElementById('ib'); if (i) i.remove(); });

  function home() {
    var h = '<section class="hero"><div class="eyebrow">' + t('eyebrow') + '</div><h1>' + t('h') + '</h1><p>' + t('sub') + '</p></section>';
    C.forEach(function (c) {
      var d = done(c).length, n = c.lessons.length, last = st.last[pk(c)] || 1;
      h += '<article class="card"><div class="eyebrow">' + t('free') + ' · ' + num(n) + ' ' + t('lessons') + '</div><h2>' + esc(c.title[st.lang]) + '</h2><p class="meta">' + esc(c.desc[st.lang]) + '</p>' +
        '<div class="bar"><i style="width:' + pct(c) + '%"></i></div><div class="meta">' + num(d) + ' ' + t('of') + ' ' + num(n) + ' ' + t('done') + '</div>' +
        '<div class="row"><a class="btn" href="#/' + c.id + '/' + (d ? last : 1) + '">' + (d ? t('resume') : t('start')) + '</a><a class="btn ghost" href="#/' + c.id + '">' + t('back') + '</a></div></article>';
    });
    return shell(h + '<p class="meta">' + t('more') + '</p>' + updCard());
  }

  function course(c) {
    var D = done(c), h = '<section class="hero"><div class="eyebrow">' + t('free') + '</div><h1>' + esc(c.title[st.lang]) + '</h1><p>' + esc(c.desc[st.lang]) + '</p></section>' +
      '<div class="bar"><i style="width:' + pct(c) + '%"></i></div><div class="meta">' + num(D.length) + ' ' + t('of') + ' ' + num(c.lessons.length) + ' ' + t('done') + ' · ' + pct(c) + '%</div>' +
      '<div class="card"><ul class="lessons">' + c.lessons.map(function (l) {
        var dn = D.indexOf(l.n) > -1;
        return '<li class="' + (dn ? 'done' : '') + '"><a href="#/' + c.id + '/' + l.n + '"><span class="num">' + (dn ? '✓' : num(l.n)) + '</span><span class="lt">' + esc(l[st.lang].title) + (st.lang === 'en' ? '<small>' + l.dur + ' ' + t('len') + '</small>' : '') + '</span></a></li>';
      }).join('') + '</ul></div><div class="row"><a class="btn" href="#/' + c.id + '/' + (st.last[pk(c)] || 1) + '">' + (D.length ? t('resume') : t('start')) + '</a>' +
      '<a class="btn ghost" href="' + c.workbook[st.lang] + '" target="_blank" rel="noopener">' + t('workbook') + '</a>' +
      '<a class="btn ghost" href="#/' + c.id + '/cert">' + t('cert') + '</a></div>' +
      '<div class="row noprint"><a href="' + c.playlist[st.lang] + '" target="_blank" rel="noopener">' + t('playlist') + '</a></div>' +
      (D.length ? '<div class="row noprint"><button class="btn ghost sm" data-reset="' + c.id + '">' + t('reset') + '</button></div>' : '');
    return shell(h);
  }

  function lesson(c, n) {
    var l = c.lessons[n - 1]; if (!l) return home();
    st.last[pk(c)] = n; save();
    var L = l[st.lang], dn = done(c).indexOf(n) > -1, vid = l.yt[st.lang];
    var h = '<p class="noprint"><a href="#/' + c.id + '">← ' + t('back') + '</a></p><div class="eyebrow">' + esc(c.title[st.lang]) + ' · ' + t('lesson') + ' ' + num(n) + ' ' + t('of') + ' ' + num(c.lessons.length) + '</div><h1>' + esc(L.title) + '</h1>' +
      '<div class="bar"><i style="width:' + pct(c) + '%"></i></div>' +
      '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + vid + '?rel=0&modestbranding=1" title="' + esc(L.title) + '" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
      '<p class="meta"><a href="https://youtu.be/' + vid + '" target="_blank" rel="noopener">' + t('watchYT') + '</a></p>' +
      '<div class="card"><h3>' + t('summary') + '</h3><p>' + esc(L.summary) + '</p><h3>' + t('steps') + '</h3><ul class="steps">' + L.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' + (L.note ? '<p class="meta">' + esc(L.note) + '</p>' : '') + '</div>' +
      '<label class="chk"><input type="checkbox" id="dn" ' + (dn ? 'checked' : '') + '><span>' + t('mark') + '</span></label>' +
      '<div class="nav2">' + (n > 1 ? '<a class="btn ghost" href="#/' + c.id + '/' + (n - 1) + '">' + t('prev') + '</a>' : '<span></span>') +
      (n < c.lessons.length ? '<a class="btn" href="#/' + c.id + '/' + (n + 1) + '">' + t('next') + '</a>' : '<a class="btn" href="#/' + c.id + '/cert">' + t('cert') + '</a>') + '</div>';
    return shell(h);
  }

  function cert(c) {
    var ok = done(c).length === c.lessons.length, d = new Date().toLocaleDateString(st.lang === 'ar' ? 'ar-EG' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
    var h = '<p class="noprint"><a href="#/' + c.id + '">← ' + t('back') + '</a></p><h1 class="noprint">' + t('cert') + '</h1>';
    if (!ok) return shell(h + '<div class="card"><p>' + t('certLock') + '</p><div class="bar"><i style="width:' + pct(c) + '%"></i></div><a class="btn" href="#/' + c.id + '/' + (st.last[pk(c)] || 1) + '">' + t('resume') + '</a></div>');
    h += '<div class="card noprint"><label class="meta" for="nm">' + t('certName') + '</label><br><input class="txt" id="nm" value="' + esc(st.name || '') + '" maxlength="60"></div>' +
      '<div class="cert"><img src="icons/icon-192.png" alt=""><h1>' + t('certTitle') + '</h1><p>' + (st.lang === 'ar' ? 'تشهد Nilowave Studio بأن' : 'Nilowave Studio certifies that') + '</p><div class="who" id="who">' + esc(st.name || '…') + '</div><p>' + t('certText') + '</p><h2>' + esc(c.title[st.lang]) + '</h2><p>' + num(c.lessons.length) + ' ' + t('lessons') + '<br>' + d + '</p><p class="small">' + t('certNote') + '<br>nilowave.pages.dev</p></div>' +
      '<div class="row noprint"><button class="btn" id="pr">' + t('print') + '</button></div>';
    return shell(h);
  }

  function render() {
    var r = route(), c = r[0] && C.filter(function (x) { return x.id === r[0]; })[0], h;
    if (!r[0]) h = home(); else if (!c) h = home(); else if (!r[1]) h = course(c); else if (r[1] === 'cert') h = cert(c); else h = lesson(c, parseInt(r[1], 10));
    document.getElementById('app').innerHTML = h; window.scrollTo(0, 0); bind(c, r);
  }
  function bind(c, r) {
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang]'), function (b) { b.onclick = function () { st.lang = b.getAttribute('data-lang'); save(); render(); }; });
    var dn = document.getElementById('dn');
    if (dn) dn.onchange = function () { var k = pk(c), n = parseInt(r[1], 10), a = st.p[k] || []; a = a.filter(function (x) { return x !== n; }); if (dn.checked) a.push(n); st.p[k] = a.sort(function (x, y) { return x - y; }); save(); toast(t('saved')); var b = document.querySelector('.bar>i'); if (b) b.style.width = pct(c) + '%'; };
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
