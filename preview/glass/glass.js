(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.panel').forEach(function (p) {
    p.addEventListener('pointermove', function (e) {
      var b = p.getBoundingClientRect();
      p.style.setProperty('--mx', ((e.clientX - b.left) / b.width * 100).toFixed(1) + '%');
      p.style.setProperty('--my', ((e.clientY - b.top) / b.height * 100).toFixed(1) + '%');
      p.classList.add('lit');
    }, { passive: true });
    p.addEventListener('pointerleave', function () { p.classList.remove('lit'); });
  });
  function setBlob(goo, cls, t, o) {
    var el = goo && goo.querySelector(cls);
    if (!el) return;
    el.style.transform = t;
    el.style.opacity = o;
    el.style.transition = reduce ? 'none' : 'transform .62s cubic-bezier(.2,.9,.25,1.15), opacity .2s ease';
  }
  var confirm = document.getElementById('btnConfirm');
  var calcGoo = document.querySelector('#pCalc .goo');
  var total = document.getElementById('total');
  var counting = false;
  if (confirm) {
    confirm.addEventListener('click', function () {
      if (confirm.classList.contains('done')) {
        confirm.classList.remove('done');
        setBlob(calcGoo, '.b2', 'translate(-50%,-50%) scale(.2)', 0);
        setBlob(calcGoo, '.b1', 'translate(-50%,-50%) scale(1)', 0);
        total.textContent = '5,400 ج.م';
        return;
      }
      confirm.classList.add('done');
      setBlob(calcGoo, '.b1', 'translate(-50%,-50%) scale(1)', .28);
      setBlob(calcGoo, '.b2', 'translate(calc(-50% + 118px),-50%) scale(1)', .95);
      setTimeout(function () { setBlob(calcGoo, '.b2', 'translate(-50%,-50%) scale(1.05)', .95); }, 220);
      setTimeout(function () { setBlob(calcGoo, '.b2', 'translate(-50%,-50%) scale(.2)', 0); setBlob(calcGoo, '.b1', 'translate(-50%,-50%) scale(1)', 0); }, 620);
      if (!reduce && !counting) {
        counting = true;
        var to = 5400, t0 = performance.now(), dur = 900;
        (function step(now) {
          var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          total.textContent = Math.round(to * e).toLocaleString('en-US') + ' ج.م';
          if (k < 1) requestAnimationFrame(step); else counting = false;
        })(t0);
      }
    });
  }
  var save = document.getElementById('btnSave');
  var saveGoo = document.querySelector('#pSave .goo');
  var saveHint = document.getElementById('saveHint');
  if (save) {
    save.addEventListener('click', function () {
      if (save.classList.contains('saved')) {
        save.classList.remove('saved');
        save.querySelector('.lbl').textContent = 'حفظ';
        saveHint.textContent = 'لم يُحفظ بعد';
        return;
      }
      save.classList.add('saved');
      save.querySelector('.lbl').textContent = 'اتحفظ';
      saveHint.textContent = 'محفوظ في المكتبة';
      setBlob(saveGoo, '.b1', 'translate(-50%,-50%) scale(1)', .25);
      setBlob(saveGoo, '.b2', 'translate(-50%,calc(-50% - 34px)) scale(1)', .9);
      setTimeout(function () { setBlob(saveGoo, '.b2', 'translate(-50%,-50%) scale(.85)', .9); }, 260);
      setTimeout(function () { setBlob(saveGoo, '.b2', 'translate(-50%,-50%) scale(.2)', 0); setBlob(saveGoo, '.b1', 'translate(-50%,-50%) scale(1)', 0); }, 700);
    });
  }
  var inv = document.getElementById('btnInvoice');
  var invHint = document.getElementById('invHint');
  if (inv) {
    inv.addEventListener('click', function () {
      if (inv.dataset.busy) return;
      if (inv.classList.contains('done')) {
        inv.classList.remove('done');
        inv.querySelector('.lbl').textContent = 'تحميل الفاتورة';
        inv.style.setProperty('--p', 0);
        invHint.textContent = 'فاتورة رقم ٢٠٢٦-٠٤٨';
        return;
      }
      inv.dataset.busy = '1';
      inv.classList.add('busy');
      invHint.textContent = 'جارٍ التحميل…';
      var t0 = performance.now(), dur = reduce ? 60 : 1150;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur);
        inv.style.setProperty('--p', (p * 100).toFixed(1));
        if (p < 1) requestAnimationFrame(step);
        else {
          inv.classList.remove('busy');
          inv.classList.add('done');
          inv.querySelector('.lbl').textContent = 'تم التحميل';
          invHint.textContent = 'فاتورة رقم ٢٠٢٦-٠٤٨ — ٤٨ ك.ب';
          delete inv.dataset.busy;
        }
      })(t0);
    });
  }
  window.__glass = {
    confirm: function () { confirm && confirm.click(); },
    save: function () { save && save.click(); },
    invoice: function () { inv && inv.click(); }
  };
})();
