/* Nilowave: service worker, install (header button, banner, iOS/other steps) and update flow. AR + EN. */
(function () {
  var VERSION = '1.1.2';
  var ar = (document.documentElement.lang || '').indexOf('ar') === 0;
  var T = ar ? { t: 'ثبّت تطبيق Nilowave', d: 'أدوات مجانية بنقرة واحدة من شاشتك الرئيسية، وتعمل دون اتصال.', i: 'تثبيت', x: 'لاحقًا', btn: 'تثبيت التطبيق', how: 'تثبيت Nilowave', got: 'فهمت',
      ios: ['في Safari: اضغط زر المشاركة (مربع بداخله سهم لأعلى).', 'مرّر لأسفل واختر «إضافة إلى الشاشة الرئيسية».', 'اضغط «إضافة» في الأعلى.'],
      gen: ['افتح قائمة المتصفح (النقاط الثلاث).', 'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».', 'أكّد، فيظهر التطبيق على شاشتك الرئيسية.'],
      ver: 'إصدار التطبيق', chk: 'التحقق من التحديثات', checking: 'جارٍ التحقق...', latest: 'لديك أحدث إصدار', err: 'تعذّر التحقق', avail: 'إصدار جديد متاح', now: 'حدّث الآن', work: 'جارٍ التحديث...' }
    : { t: 'Install the Nilowave app', d: 'Free tools one tap from your home screen, working offline.', i: 'Install', x: 'Not now', btn: 'Install app', how: 'Install Nilowave', got: 'Got it',
      ios: ['In Safari, tap the Share button (the square with an arrow pointing up).', 'Scroll down and tap "Add to Home Screen".', 'Tap "Add" at the top.'],
      gen: ['Open the browser menu (three dots).', 'Tap "Install app" or "Add to Home screen".', 'Confirm. The app appears on your home screen.'],
      ver: 'App version', chk: 'Check for updates', checking: 'Checking...', latest: 'You have the latest version', err: 'Could not check', avail: 'New version available', now: 'Update now', work: 'Updating...' };
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var deferred = null, bar = null, refreshing = false;
  var css = document.createElement('style');
  css.textContent = '.nw-box{position:fixed;inset-inline-end:20px;inset-inline-start:auto;bottom:max(20px,env(safe-area-inset-bottom));z-index:9999;width:min(264px,calc(100vw - 40px));margin:0;background:#111a2e;color:#e9e4d6;border:1px solid #c9a24b;border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.45);font:14px/1.5 system-ui,"Noto Sans Arabic",sans-serif}.nw-box b{color:#c9a24b}.nw-row{display:flex;gap:8px;margin-top:10px;justify-content:flex-end;align-items:center}.nw-b{background:#c9a24b;border:0;color:#0b1220;border-radius:8px;padding:7px 16px;font:inherit;font-weight:700;cursor:pointer}.nw-g{background:none;border:1px solid #3a4560;color:#e9e4d6;border-radius:8px;padding:7px 14px;cursor:pointer;font:inherit}.nw-box .nw-d{font-size:12.5px;opacity:.82;margin-top:3px}.nw-box .nw-x{background:none;border:0;color:#8693aa;font:inherit;font-size:19px;line-height:1;cursor:pointer;padding:0 4px;align-self:center}.nw-ver{margin-top:10px;font-size:12px;color:#8693aa;text-align:center}.nw-ver button{background:none;border:0;color:#c9a24b;cursor:pointer;font:inherit;text-decoration:underline;padding:0 4px}header.nv .nv-links a.nw-inst{border:1px solid #c9a24b;border-radius:2rem;padding:.3rem .85rem;font-size:.85rem;color:#c9a24b}header.nv .nv-links a.nw-inst::after{display:none}.nw-box.nw-slim{inset-inline:0;bottom:0;width:auto;margin:0;border-radius:0;border:0;border-top:1px solid #c9a24b;padding:8px 14px;padding-bottom:max(8px,env(safe-area-inset-bottom));display:flex;align-items:center;gap:10px;font-size:13px;line-height:1.35}.nw-slim .nw-txt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.nw-slim .nw-row{margin:0;flex:0 0 auto;gap:6px}.nw-slim .nw-b,.nw-slim .nw-g{padding:6px 12px;font-size:13px}.nw-box.nw-toast{inset-inline-start:auto;inset-inline-end:20px;width:min(330px,calc(100vw - 40px));bottom:max(20px,env(safe-area-inset-bottom));border-radius:999px;border:1px solid #c9a24b;padding:7px 10px;box-shadow:0 8px 24px rgba(0,0,0,.5)}.nw-toast .nw-txt{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12.5px}.nw-toast .nw-row{margin:0;flex:0 0 auto;gap:4px}.nw-toast .nw-b,.nw-toast .nw-x{padding:5px 10px;font-size:12.5px}body.nw-toast-on{padding-bottom:64px}';
  document.head.appendChild(css);
  /* reserve page space equal to the banner, so a fixed banner never sits on top of page content */
  function reserve(el) {
    if (!el) return;
    var prev = document.body.style.paddingBottom;
    var set = function () { var h = Math.ceil(el.getBoundingClientRect().height) + 12; document.documentElement.style.setProperty('--nw-banner-h', h + 'px'); document.body.classList.add('nw-banner-on'); document.body.style.paddingBottom = h + 'px'; };
    set(); setTimeout(set, 500);
    var rm = el.remove.bind(el);
    el.remove = function () { document.documentElement.style.setProperty('--nw-banner-h', '0px'); document.body.classList.remove('nw-banner-on'); document.body.style.paddingBottom = prev; rm(); };
  }
  function box(html) { var d = document.createElement('div'); d.className = 'nw-box'; d.setAttribute('role', 'dialog'); d.dir = ar ? 'rtl' : 'ltr'; d.innerHTML = html; var lb = d.querySelector('b'); if (lb && lb.textContent.trim()) { d.setAttribute('aria-label', lb.textContent.trim()); } else { d.setAttribute('aria-label', ar ? 'تنبيه' : 'Notice'); } document.body.appendChild(d); return d; }

  /* ---- install ---- */
  function arNum(s) { return String(s).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }

  function steps() {
    var l = ios ? T.ios : T.gen;
    var d = box('<b>' + T.how + '</b><ol style="margin:8px 0 0;padding-inline-start:20px">' + l.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><div class="nw-row"><button class="nw-b" type="button">' + T.got + '</button></div>');
    d.querySelector('button').onclick = function () { d.remove(); };
  }
  function installNow() {
    if (deferred) { var d = deferred; deferred = null; d.prompt(); if (d.userChoice) d.userChoice.then(function (r) { if (r && r.outcome === 'accepted' && bar) bar.remove(); }); return; }
    if (bar) bar.remove(); steps();
  }
  function banner(hint) {
    if (bar || standalone) return;
    /* keep the legal pages clear: the banner would sit over the policy links */
    if (/^\/(ar\/)?(privacy|terms|refunds|cookies)\//.test(location.pathname)) return;
    /* and the interactive tools: a fixed banner would sit over the thing you came to use */
    if (document.body && document.body.hasAttribute('data-no-install')) return;
    try { if (localStorage.getItem('nilowave-install-dismissed') === '1') return; } catch (e) {}
    var slim = matchMedia('(max-width: 640px)').matches;
    bar = box(slim
      ? '<span class="nw-txt"><b>' + T.t + '</b></span><span class="nw-row"><button class="nw-g" data-x type="button" aria-label="' + T.x + '">×</button>' + (hint ? '' : '<button class="nw-b" data-i type="button">' + T.i + '</button>') + '</span>'
      : '<span class="nw-txt"><b>' + T.t + '</b></span><span class="nw-row">' + (hint ? '' : '<button class="nw-b" data-i type="button">' + T.i + '</button>') + '<button class="nw-x" data-x type="button" aria-label="' + T.x + '" title="' + T.x + '">&times;</button></span>');
    if (slim) bar.classList.add('nw-slim'); else bar.classList.add('nw-slim', 'nw-toast');
    bar.querySelector('[data-x]').onclick = function () { try { localStorage.setItem('nilowave-install-dismissed', '1'); } catch (e) {} bar.remove(); };
    bar.title = hint ? T.ios[0] : T.d;
    var b = bar.querySelector('[data-i]'); if (b) b.onclick = installNow;
    if (slim) { reserve(bar); return; }
    document.body.classList.add('nw-toast-on');
    var watch = function (reposition) {
      if (!document.body.contains(bar)) { removeEventListener('scroll', onS); document.body.classList.remove('nw-toast-on'); return; }
      if (reposition) pickSide(bar);
      bar.style.visibility = fits(bar) ? '' : 'hidden';
    };
    var onS = throttle(function () { watch(true); }, 120);
    watch(true);
    setInterval(function () { if (!document.body.contains(bar)) return; watch(false); }, 400);
    addEventListener('scroll', onS, { passive: true });
    addEventListener('resize', onS);

  }
  function throttle(fn, ms) {
    var t = 0, last = 0;
    return function () {
      var now = Date.now(), wait = ms - (now - last);
      if (wait <= 0) { last = now; fn(); }
      else { clearTimeout(t); t = setTimeout(function () { last = Date.now(); fn(); }, wait); }
    };
  }
  function fits(el) {
    try {
      var r = el.getBoundingClientRect(), pad = 8, bad = 0;
      [].slice.call(document.querySelectorAll('.card,.tcard,.mw-plaque,.tw-card,.grid a,article')).forEach(function (n) {
        var c = n.getBoundingClientRect();
        if (r.right <= c.left - pad || r.left >= c.right + pad || r.bottom <= c.top - pad || r.top >= c.bottom + pad) return;
        bad++;
      });
      return bad === 0;
    } catch (e) { return true; }
  }
  /* if every band in the bottom half is covered by a card, hold the toast back
     and show it the moment a clear spot exists (a section gap, the end of a list) */
  function waitClear(el) {
    el.style.visibility = 'hidden';
    var tries = 0, t0 = Date.now();
    var tick = function () {
      if (!document.body.contains(el)) return;
      if (pickSide(el)) { el.style.visibility = ''; return; }
      if (Date.now() - t0 > 15000) { el.style.visibility = ''; return; }
      tries++; if (tries < 60) setTimeout(tick, 250);
    };
    setTimeout(tick, 250);
  }
  /* the toast must not sit on a card: measure both bottom corners and take the free one */
  function pickSide(el) {
    try {
      var r = el.getBoundingClientRect();
      var w = r.width || 264, h = r.height || 120;
      var vh = innerHeight, vw = innerWidth;
      var pad = 8;
      var items = [].slice.call(document.querySelectorAll('.card,.tcard,.mw-plaque,.tw-card,.grid a,article')).map(function (n) {
        var c = n.getBoundingClientRect();
        return { left: c.left - pad, right: c.right + pad, top: c.top - pad, bottom: c.bottom + pad };
      });
      var area = function (x, y) {
        var box = { left: x, right: x + w, top: y, bottom: y + h }, sum = 0;
        items.forEach(function (c) {
          var ox = Math.min(box.right, c.right) - Math.max(box.left, c.left);
          var oy = Math.min(box.bottom, c.bottom) - Math.max(box.top, c.top);
          if (ox > 0 && oy > 0) sum += ox * oy;
        });
        return sum;
      };
      var gap = 20, best = null;
      var natRight = !(getComputedStyle(el).direction === 'rtl');
      var order = natRight ? [true, false] : [false, true];
      for (var k = 0; k < 2 && !best; k++) {
        var right = order[k], x = right ? vw - w - gap : gap;
        var least = null;
        for (var y = vh - h - gap; y > vh * 0.5; y -= 6) {
          var a = area(x, y);
          if (a === 0) { least = { y: y, right: right, a: 0 }; break; }
          if (!least || a < least.a) least = { y: y, right: right, a: a };
        }
        if (least && (least.a === 0 || k === 1)) best = least;
      }
      if (!best) return false;
      el.style.bottom = (vh - best.y - h) + 'px';
      el.style.insetInlineStart = '';
      el.style.insetInlineEnd = '';
      el.style.left = best.right ? 'auto' : gap + 'px';
      el.style.right = best.right ? gap + 'px' : 'auto';
      return best.a === 0;
    } catch (e) {}
  }
  /* the prompt waits for a real scroll (300px): it never opens on top of the page. */
  var armed = false, fired = false;
  function fire(hint) { if (fired) return; fired = true; banner(hint); }
  function onScroll() { if ((window.scrollY || document.documentElement.scrollTop || 0) > 300) fire(armedHint); }
  var armedHint = false;
  function arm(hint) {
    if (armed) return; armed = true; armedHint = !!hint;
    addEventListener('scroll', onScroll, { passive: true });
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; arm(false); });
  addEventListener('appinstalled', function () { deferred = null; if (bar) bar.remove(); var h = document.querySelector('.nw-inst'); if (h) h.remove(); });
  if (ios && !standalone) addEventListener('load', function () { arm(true); });

  /* ---- permanent header button ---- */
  function headerBtn() {
    if (standalone) return;
    var nav = document.querySelector('header.nv .nv-links'); if (!nav || nav.querySelector('.nw-inst')) return;
    var a = document.createElement('a'); a.href = '#'; a.className = 'nw-inst'; a.textContent = T.btn;
    a.onclick = function (e) { e.preventDefault(); installNow(); };
    var lang = nav.querySelector('a.lang'); nav.insertBefore(a, lang || nav.firstChild);
  }

  /* ---- version + updates ---- */
  var st = null;
  function footerRow() {
    var f = document.querySelector('footer'); if (!f || f.querySelector('.nw-ver')) return;
    var d = document.createElement('div'); d.className = 'nw-ver'; d.dir = ar ? 'rtl' : 'ltr';
    d.innerHTML = T.ver + ' ' + (ar ? arNum(VERSION) : VERSION) + ' · <button type="button" data-c>' + T.chk + '</button><span data-s></span> <button type="button" data-u hidden>' + T.now + '</button>';
    f.appendChild(d); st = d;
    d.querySelector('[data-c]').onclick = check; d.querySelector('[data-u]').onclick = apply;
  }
  function say(m, avail) { if (!st) return; st.querySelector('[data-s]').textContent = m ? ' ' + m : ''; st.querySelector('[data-u]').hidden = !avail; }
  function apply() {
    say(T.work, false);
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (reg && reg.waiting) { refreshing = true; reg.waiting.postMessage('SKIP_WAITING'); setTimeout(function () { location.reload(); }, 6000); } else location.reload();
    }).catch(function () { location.reload(); });
  }
  var upd = null;
  function updBanner() {
    say(T.avail, true);
    if (upd) return;
    upd = box('<b>' + T.avail + '</b><div class="nw-row"><button class="nw-b" type="button">' + T.now + '</button></div>');
    upd.style.bottom = 'calc(max(12px,env(safe-area-inset-bottom)) + 0px)'; upd.style.zIndex = 10000;
    upd.querySelector('button').onclick = apply;
  }
  function watch(reg) {
    if (!reg) return;
    if (reg.waiting && navigator.serviceWorker.controller) updBanner();
    reg.addEventListener('updatefound', function () { var w = reg.installing; if (!w) return; w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) updBanner(); }); });
  }
  function check() {
    if (!('serviceWorker' in navigator)) { say(T.err, false); return; }
    say(T.checking, false);
    navigator.serviceWorker.getRegistration().then(function (reg) {
      if (!reg) { say(T.err, false); return; }
      return reg.update().then(function () { setTimeout(function () { if (reg.waiting) updBanner(); else if (!reg.installing) say(T.latest, false); }, 1500); });
    }).catch(function () { say(T.err, false); });
  }
  if ('serviceWorker' in navigator) {
    addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').then(function (reg) { watch(reg); reg.update().catch(function () {}); }).catch(function () {});
    });
    navigator.serviceWorker.addEventListener('controllerchange', function () { if (refreshing) location.reload(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) navigator.serviceWorker.getRegistration().then(function (r) { if (r) r.update().catch(function () {}); }).catch(function () {}); });
  }
  function init() { headerBtn(); footerRow(); }
  /* the header button must be in the DOM before the first paint, otherwise the nav
     and the hero below it shift when it is added (measured CLS 0.016 at 1440) */
  if (document.querySelector('header.nv .nv-links')) { try { headerBtn(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
