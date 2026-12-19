/* Nilowave app effects: one per app, driven by <body data-fx="...">. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function layer(host, cls) {
    var d = document.createElement('div');
    d.className = 'nfx-layer ' + cls;
    d.setAttribute('aria-hidden', 'true');
    host.appendChild(d);
    return d;
  }
  function waitFor(sel, cb, tries) {
    tries = tries === undefined ? 40 : tries;
    var el = document.querySelector(sel);
    if (el) return cb(el);
    if (tries <= 0) return;
    setTimeout(function () { waitFor(sel, cb, tries - 1); }, 150);
  }
  function heroPainted(hero) {
    var r = hero.getBoundingClientRect();
    if (r.height < 100 || r.bottom < 60) return false;
    var y = Math.min(Math.max(r.top + 60, 20), innerHeight - 20);
    var el = document.elementFromPoint(innerWidth / 2, y);
    return !!(el && hero.contains(el));
  }
  function whenPainted(hero, layer, tries) {
    tries = tries === undefined ? 75 : tries;
    if (tries <= 0) return;
    if (heroPainted(hero)) { layer.classList.add('nfx-go'); return; }
    setTimeout(function () { whenPainted(hero, layer, tries - 1); }, 200);
  }
  function host(hero) {
    hero.style.position = 'relative';
    hero.style.overflow = 'hidden';
    return hero;
  }

  function shimmer() {
    waitFor('section.nh-hero', function (hero) {
      if (hero.dataset.nfx) return; hero.dataset.nfx = '1';
      var d = layer(host(hero), 'nfx-finishes');
      var b = document.createElement('div');
      b.className = 'nfx-shimmer';
      d.appendChild(b);
      whenPainted(hero, d);
    });
  }

  function sparks() {
    waitFor('section.nh-hero', function (hero) {
      if (hero.dataset.nfx) return; hero.dataset.nfx = '1';
      var h = hero.getBoundingClientRect().height || 420;
      hero.style.setProperty('--nfx-h', Math.round(h) + 'px');
      var d = layer(host(hero), 'nfx-freelance');
      for (var i = 0; i < 24; i++) {
        var s = document.createElement('span');
        s.className = 'nfx-spark';
        var sz = (3 + Math.random() * 5).toFixed(1);
        s.style.width = sz + 'px';
        s.style.height = sz + 'px';
        s.style.left = (Math.random() * 100).toFixed(1) + '%';
        s.style.bottom = '-6px';
        s.style.animationDuration = (2.2 + Math.random() * 1.6).toFixed(2) + 's';
        s.style.animationDelay = (-Math.random() * 3).toFixed(2) + 's';
        d.appendChild(s);
      }
      whenPainted(hero, d);
    });
  }

  function reveal() {
    var h1 = document.querySelector('h1');
    if (!h1) return;
    var btn = null, cands = document.querySelectorAll('a,button');
    for (var i = 0; i < cands.length; i++) {
      if (/Open Nilo Courses/i.test(cands[i].textContent || '')) { btn = cands[i]; break; }
    }
    var wrap = h1.closest('.wrap') || document.body;
    if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
    var p = h1.nextElementSibling;
    var top = h1.offsetTop - 18;
    var bottom = (btn ? btn.offsetTop + btn.offsetHeight : h1.offsetTop + h1.offsetHeight) + 18;
    if (!reduce) {
      var v = document.createElement('div');
      v.className = 'nfx-veil';
      v.setAttribute('aria-hidden', 'true');
      v.style.top = top + 'px';
      v.style.height = (bottom - top) + 'px';
      wrap.appendChild(v);
      v.addEventListener('animationend', function () { if (v.parentNode) v.parentNode.removeChild(v); });
    }
    [h1, p, btn].forEach(function (el, idx) {
      if (!el) return;
      el.classList.add('nfx-in');
      el.style.animationDelay = (0.18 + idx * 0.14).toFixed(2) + 's';
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      el.style.zIndex = '3';
    });
  }

  function headlights() {
    var h1 = document.querySelector('h1');
    if (!h1) return;
    var wrap = h1.closest('.wrap') || h1.parentElement;
    if (!wrap || wrap.dataset.nfx) return; wrap.dataset.nfx = '1';
    if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
    wrap.style.overflow = 'hidden';
    var d = layer(wrap, 'nfx-cars');
    var beam = document.createElement('div'); beam.className = 'nfx-beam'; d.appendChild(beam);
    var glow = document.createElement('div'); glow.className = 'nfx-glow'; d.appendChild(glow);
    var probe = h1, r = h1.getBoundingClientRect();
    if (r.height < 40) {
      probe = null;
      var kids = wrap.querySelectorAll('h1,h2,p,section,div');
      for (var i = 0; i < kids.length; i++) {
        var kr = kids[i].getBoundingClientRect();
        if (kr.height > 60 && kr.width > 100) { probe = kids[i]; break; }
      }
    }
    var base = probe || wrap;
    var top = base.offsetTop - 26;
    var bottom = base.offsetTop + base.offsetHeight + 130;
    d.style.top = top + 'px';
    d.style.height = (bottom - top) + 'px';
    whenPainted(base, d);
  }

  function apply(fx) {
    if (fx === 'finishes') shimmer();
    else if (fx === 'freelance') sparks();
    else if (fx === 'cars') headlights();
  }

  function keep(fx) {
    /* The app shells re-render their route; if the hero is replaced the layer goes with it. */
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      if (tries > 40) { clearInterval(timer); return; }
      if (!document.querySelector('.nfx-layer')) apply(fx);
    }, 300);
  }

  function start() {
    var fx = document.body.getAttribute('data-fx');
    if (fx === 'finishes' || fx === 'freelance' || fx === 'cars') { apply(fx); keep(fx); }
    else if (fx === 'courses') reveal();
  }
  if (document.readyState !== 'loading') start();
  else document.addEventListener('DOMContentLoaded', start);
})();
