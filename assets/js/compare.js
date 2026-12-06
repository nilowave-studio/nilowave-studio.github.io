/* Nilowave: before/after comparison slider.
   Ready, but not placed on any page: it is only there for pages that have two
   real images of the same thing, before and after. It builds nothing until the
   two images have actually loaded, so a page never shows an empty frame.

   Usage (inside any page):
     <div data-nv-compare data-before="Before" data-after="After">
       <img src="/assets/real-before.jpg" alt="...">
       <img src="/assets/real-after.jpg" alt="...">
     </div>
   The first image is the before, the second is the after. Labels are optional
   and fall back to "Before" / "After" ("قبل" / "بعد" on Arabic pages). */
(function () {
  'use strict';
  var roots = document.querySelectorAll('[data-nv-compare]');
  if (!roots.length) return;
  var AR = (document.documentElement.lang || 'en').indexOf('ar') === 0;

  var CSS =
    '.nv-cmp{position:relative;margin:1.6rem 0;border-radius:1.1rem;overflow:hidden;' +
    'border:1px solid rgba(201,162,75,.22);background:#0B1220;touch-action:pan-y;user-select:none}' +
    '.nv-cmp img{display:block;width:100%;height:auto;pointer-events:none}' +
    '.nv-cmp .c-after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;' +
    'clip-path:inset(0 0 0 var(--c,50%))}' +
    'html[lang="ar"] .nv-cmp .c-after{clip-path:inset(0 var(--c,50%) 0 0)}' +
    '.nv-cmp .c-line{position:absolute;top:0;bottom:0;left:var(--c,50%);width:2px;background:#F2DCA4;' +
    'box-shadow:0 0 10px rgba(226,201,138,.5);transform:translateX(-50%);pointer-events:none}' +
    '.nv-cmp .c-knob{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:38px;height:38px;' +
    'border-radius:50%;background:#F2DCA4;box-shadow:0 0 0 2px rgba(11,18,32,.7),0 4px 14px rgba(0,0,0,.45);' +
    'display:flex;align-items:center;justify-content:center;color:#0B1220;font:600 13px/1 Inter,system-ui,sans-serif}' +
    '.nv-cmp .c-knob::before{content:"\\2039";margin-inline-end:2px}.nv-cmp .c-knob::after{content:"\\203A";margin-inline-start:2px}' +
    '.nv-cmp input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}' +
    'html[lang="ar"] .nv-cmp input{direction:rtl}' +
    '.nv-cmp input:focus-visible + .c-line .c-knob{outline:2px solid #F2DCA4;outline-offset:4px}' +
    '.nv-cmp .c-tag{position:absolute;bottom:10px;padding:.28rem .6rem;border-radius:999px;' +
    'background:rgba(11,18,32,.72);color:#F7F1E4;font:500 11px/1.4 Inter,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase}' +
    '.nv-cmp .c-tag.b{left:10px}.nv-cmp .c-tag.a{right:10px}' +
    'html[lang="ar"] .nv-cmp .c-tag.b{left:auto;right:10px}html[lang="ar"] .nv-cmp .c-tag.a{right:auto;left:10px}' +
    'html[lang="ar"] .nv-cmp .c-tag{font-family:"Noto Sans Arabic",sans-serif;letter-spacing:0;text-transform:none;font-size:11.5px}';

  function style() {
    if (document.getElementById('nv-cmp-css')) return;
    var s = document.createElement('style'); s.id = 'nv-cmp-css'; s.textContent = CSS;
    document.head.appendChild(s);
  }

  function ready(root) {
    var imgs = root.querySelectorAll('img');
    if (imgs.length < 2) return false;
    for (var i = 0; i < 2; i++) { if (!imgs[i].complete || !imgs[i].naturalWidth) return false; }
    return true;
  }

  function build(root) {
    if (root.getAttribute('data-cmp-built') === '1') return;
    var imgs = root.querySelectorAll('img');
    var before = imgs[0], after = imgs[1];
    var bLabel = root.getAttribute('data-before') || (AR ? 'قبل' : 'Before');
    var aLabel = root.getAttribute('data-after') || (AR ? 'بعد' : 'After');

    root.className = (root.className ? root.className + ' ' : '') + 'nv-cmp';
    root.setAttribute('data-cmp-built', '1');
    root.style.setProperty('--c', '50%');

    var afterImg = after.cloneNode(true);
    afterImg.className = 'c-after';
    after.remove();
    root.appendChild(afterImg);

    var input = document.createElement('input');
    input.type = 'range'; input.min = 0; input.max = 100; input.value = 50; input.step = 0.1;
    input.setAttribute('aria-label', (AR ? 'مقارنة قبل وبعد: ' : 'Before and after comparison: ') + (root.getAttribute('data-name') || ''));

    var line = document.createElement('div'); line.className = 'c-line';
    var knob = document.createElement('div'); knob.className = 'c-knob'; line.appendChild(knob);
    var tb = document.createElement('span'); tb.className = 'c-tag b'; tb.textContent = bLabel;
    var ta = document.createElement('span'); ta.className = 'c-tag a'; ta.textContent = aLabel;

    root.appendChild(input); root.appendChild(line); root.appendChild(tb); root.appendChild(ta);

    input.addEventListener('input', function () {
      root.style.setProperty('--c', input.value + '%');
    });
  }

  function boot() {
    style();
    Array.prototype.forEach.call(roots, function (root) {
      if (ready(root)) { build(root); return; }
      var imgs = root.querySelectorAll('img');
      var left = 2, done = function () { if (--left <= 0 && ready(root)) build(root); };
      for (var i = 0; i < 2 && i < imgs.length; i++) {
        if (imgs[i].complete) { done(); } else {
          imgs[i].addEventListener('load', done);
          imgs[i].addEventListener('error', function () { left = 0; });
        }
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
