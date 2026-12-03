/* Nilowave: service worker registration + install banner (Android prompt, iOS hint). AR + EN. */
(function () {
  if ('serviceWorker' in navigator) addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  var ar = (document.documentElement.lang || '').indexOf('ar') === 0;
  var T = ar ? { t: 'ثبّت تطبيق Nilowave', d: 'أدوات مجانية بنقرة واحدة من شاشتك الرئيسية، وتعمل دون اتصال.', i: 'تثبيت', x: 'لاحقًا', ios: 'في Safari: اضغط زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».' }
                  : { t: 'Install the Nilowave app', d: 'Free tools one tap from your home screen, working offline.', i: 'Install', x: 'Not now', ios: 'In Safari: tap the Share button, then "Add to Home Screen".' };
  var standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if (standalone) return;
  try { if (localStorage.getItem('nilowave-install-dismissed') === '1') return; } catch (e) {}
  var ua = navigator.userAgent, ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var deferred = null, bar = null;
  function esc(s) { return s; }
  function show(hint) {
    if (bar) return;
    bar = document.createElement('div');
    bar.setAttribute('role', 'dialog'); bar.setAttribute('aria-label', T.t); bar.dir = ar ? 'rtl' : 'ltr';
    bar.style.cssText = 'position:fixed;left:12px;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:9999;max-width:460px;margin:0 auto;background:#111a2e;color:#e9e4d6;border:1px solid #c9a24b;border-radius:14px;padding:14px 16px;box-shadow:0 10px 30px rgba(0,0,0,.45);font:14px/1.5 system-ui,Cairo,sans-serif';
    bar.innerHTML = '<div style="font-weight:700;color:#c9a24b;margin-bottom:2px">' + T.t + '</div><div style="opacity:.85">' + (hint ? T.ios : T.d) + '</div><div style="display:flex;gap:8px;margin-top:10px;justify-content:flex-end">' +
      '<button type="button" data-x style="background:none;border:1px solid #3a4560;color:#e9e4d6;border-radius:8px;padding:7px 14px;cursor:pointer;font:inherit">' + T.x + '</button>' +
      (hint ? '' : '<button type="button" data-i style="background:#c9a24b;border:0;color:#0b1220;border-radius:8px;padding:7px 16px;font:inherit;font-weight:700;cursor:pointer">' + T.i + '</button>') + '</div>';
    document.body.appendChild(bar);
    bar.querySelector('[data-x]').onclick = function () { try { localStorage.setItem('nilowave-install-dismissed', '1'); } catch (e) {} bar.remove(); };
    var b = bar.querySelector('[data-i]');
    if (b) b.onclick = function () { if (!deferred) return; deferred.prompt(); deferred.userChoice.then(function () { deferred = null; bar.remove(); }); };
  }
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; setTimeout(function () { show(false); }, 4000); });
  addEventListener('appinstalled', function () { if (bar) bar.remove(); });
  if (ios) addEventListener('load', function () { setTimeout(function () { show(true); }, 6000); });
})();
