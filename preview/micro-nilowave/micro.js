/* Nilowave micro-interactions preview.
   Rules: transform/opacity only, no layout reads inside animation frames,
   and every effect has an off switch for prefers-reduced-motion. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => calm.matches;

  /* 01 — card stack: pure CSS on hover/focus. Nothing to script. */

  /* 02 — number pop-in, once, on entry */
  const counters = $$('[data-count]');
  const settle = (el) => {
    el.textContent = Number(el.dataset.count).toLocaleString('en-US') + (el.dataset.suffix || '');
  };
  if (reduced() || !('IntersectionObserver' in window)) counters.forEach(settle);
  else {
    const io = new IntersectionObserver((rows) => {
      rows.forEach((r) => {
        if (!r.isIntersecting) return;
        io.unobserve(r.target);
        const el = r.target, end = Number(el.dataset.count), suffix = el.dataset.suffix || '';
        const t0 = performance.now(), dur = 900;
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * eased).toLocaleString('en-US') + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.45 });
    counters.forEach((el) => io.observe(el));
  }

  /* 03 — skeleton loading: placeholders keep the exact size, tiles fade in */
  const grid = $('[data-grid]');
  const reload = $('[data-reload]');
  if (grid && reload) {
    const paint = (loading) => {
      grid.innerHTML = '';
      for (let i = 0; i < 3; i++) {
        const tile = document.createElement('div');
        tile.className = 'tile' + (loading ? '' : ' real');
        if (loading) tile.innerHTML = '<span class="sk"></span>';
        else tile.style.opacity = '0';
        grid.appendChild(tile);
      }
      if (!loading && !reduced()) {
        $$('.tile', grid).forEach((t, i) => {
          t.style.transition = 'opacity 320ms cubic-bezier(.22,.61,.36,1)';
          setTimeout(() => { t.style.opacity = '1'; }, 40 + i * 70);
        });
      }
    };
    reload.addEventListener('click', () => {
      paint(true);
      setTimeout(() => paint(false), reduced() ? 60 : 950);
    });
  }

  /* 04 — success check */
  const add = $('[data-add]');
  if (add) {
    let timer;
    add.addEventListener('click', () => {
      add.classList.add('is-done');
      add.setAttribute('aria-label', 'Added to cart');
      clearTimeout(timer);
      timer = setTimeout(() => {
        add.classList.remove('is-done');
        add.removeAttribute('aria-label');
      }, 1900);
    });
  }

  /* 05 — toast */
  const toast = $('[data-toast]');
  const toastText = $('[data-toast-text]');
  const trigger = $('[data-toast-trigger]');
  let toastTimer;
  const showToast = (msg) => {
    if (!toast) return;
    toastText.textContent = msg;
    toast.classList.remove('on');
    void toast.offsetWidth;            /* restart the drain bar */
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('on'), 3200);
  };
  if (trigger) trigger.addEventListener('click', () => showToast('Saved to your list.'));

  /* 06 — phone: label lift is CSS, the grouping is here */
  const phone = $('[data-phone]');
  if (phone) {
    const group = (digits) => {
      const d = digits.replace(/\D/g, '').replace(/^0/, '').slice(0, 10);
      if (d.length <= 2) return d;
      if (d.length <= 6) return d.slice(0, 2) + ' ' + d.slice(2);
      return d.slice(0, 2) + ' ' + d.slice(2, 6) + ' ' + d.slice(6);
    };
    phone.addEventListener('input', () => {
      const atEnd = phone.selectionStart === phone.value.length;
      const caretDigits = phone.value.slice(0, phone.selectionStart).replace(/\D/g, '').length;
      phone.value = group(phone.value);
      phone.closest('.field').classList.toggle('filled', phone.value.length > 0);
      if (atEnd) phone.setSelectionRange(phone.value.length, phone.value.length);
      else {
        let seen = 0, pos = 0;
        while (pos < phone.value.length && seen < caretDigits) {
          if (/\d/.test(phone.value[pos])) seen++;
          pos++;
        }
        phone.setSelectionRange(pos, pos);
      }
    });
  }

  /* 07 — like */
  $$('[data-like]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const on = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.remove('pop');
      if (!reduced()) { void btn.offsetWidth; btn.classList.add('pop'); }
      if (on) showToast('Saved to your list.');
    });
  });

  /* 08 — shimmer: one pass on load, then on hover only */
  const shim = $('[data-shimmer]');
  if (shim && !reduced()) {
    const pass = () => { shim.classList.add('on'); setTimeout(() => shim.classList.remove('on'), 950); };
    setTimeout(pass, 420);
  }


  /* 10 — line draw, once on entry */
  const wave = $('.wave'), redraw = $('[data-redraw]');
  const drawWave = () => { if (!wave) return; wave.classList.remove('drawn'); void wave.getBoundingClientRect(); wave.classList.add('drawn'); };
  if (wave) {
    if (reduced()) wave.classList.add('drawn');
    else if ('IntersectionObserver' in window) {
      const io2 = new IntersectionObserver((rows) => rows.forEach(r => { if (r.isIntersecting) { io2.unobserve(r.target); drawWave(); } }), { threshold: .5 });
      io2.observe(wave);
    } else drawWave();
    if (redraw) redraw.addEventListener('click', drawWave);
  }

  /* 11 — mask transition */
  const mask = $('[data-mask]'), maskBtn = $('[data-maskgo]'), maskLbl = $('[data-masklabel]');
  if (mask && maskBtn) {
    const names = ['Nile at dusk', 'Gold field'];
    maskBtn.addEventListener('click', () => {
      const on = !mask.classList.contains('on');
      mask.classList.toggle('on', on);
      if (maskLbl) maskLbl.textContent = names[on ? 1 : 0];
    });
  }

  /* 12 — flip, and it turns back on its own */
  $$('[data-flip]').forEach((card) => {
    let t;
    card.addEventListener('click', () => {
      const on = card.getAttribute('aria-pressed') !== 'true';
      card.setAttribute('aria-pressed', String(on));
      clearTimeout(t);
      t = setTimeout(() => card.setAttribute('aria-pressed', 'false'), 3200);
    });
  });

  /* 13 — parallax, pointer only, settles on its own */
  const par = $('[data-par]');
  if (par && !reduced()) {
    const sun = $('.sun', par), layers = $$('.pl, .wave2', par);
    let raf = 0, tx = 0, ty = 0, idle = 0;
    const paint = () => {
      raf = 0;
      if (sun) sun.style.transform = `translate(${(tx * 6).toFixed(2)}px,${(ty * 6).toFixed(2)}px)`;
      layers.forEach((l, i) => { const k = i === layers.length - 1 ? 14 : 20 + i * 4; l.style.transform = `translate(${(tx * k).toFixed(2)}px,${(ty * k).toFixed(2)}px)`; });
    };
    const rest = () => { tx = ty = 0; if (!raf) raf = requestAnimationFrame(paint); clearTimeout(idle); };
    par.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const r = par.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - .5;
      ty = (e.clientY - r.top) / r.height - .5;
      if (!raf) raf = requestAnimationFrame(paint);
      clearTimeout(idle); idle = setTimeout(rest, 1200);
    });
    par.addEventListener('pointerleave', rest);
  }

  /* 09 — dropdown */
  $$('[data-dd]').forEach((dd) => {
    const btn = $('button', dd), list = $('ul', dd), label = $('[data-dd-label]', dd);
    const opts = $$('li', list);
    const open = (v) => {
      dd.toggleAttribute('data-open', v);
      btn.setAttribute('aria-expanded', String(v));
      if (v) (opts.find((o) => o.getAttribute('aria-selected') === 'true') || opts[0]).focus();
    };
    btn.addEventListener('click', () => open(!dd.hasAttribute('data-open')));
    opts.forEach((o) => {
      o.addEventListener('click', () => {
        opts.forEach((x) => x.setAttribute('aria-selected', String(x === o)));
        label.textContent = o.textContent;
        open(false);
        btn.focus();
      });
    });
    list.addEventListener('keydown', (e) => {
      const i = opts.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); opts[(i + 1) % opts.length].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); opts[(i - 1 + opts.length) % opts.length].focus(); }
      if (e.key === 'Escape') { e.preventDefault(); open(false); btn.focus(); }
    });
    document.addEventListener('click', (e) => { if (!dd.contains(e.target)) open(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && dd.hasAttribute('data-open')) { open(false); btn.focus(); } });
  });
})();
