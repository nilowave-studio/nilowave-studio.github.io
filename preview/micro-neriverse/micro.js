/* NERIVERSE micro-interactions preview.
   Same rules as the studio system: transform and opacity only, one orange,
   and everything that moves has a still version under prefers-reduced-motion. */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => calm.matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* 01 — text state swap */
  const swapBox = $('[data-swap-box]');
  if (swapBox) {
    let back = 0;
    $('[data-swap]').addEventListener('click', () => {
      swapBox.classList.toggle('go');
      clearTimeout(back);
      back = setTimeout(() => swapBox.classList.remove('go'), 3200);   /* the demo always returns to its line */
    });
  }

  /* 02 — scramble */
  const scr = $('[data-scr]');
  if (scr) {
    const out = $('span', scr), final = scr.dataset.text, glyphs = '▚▞█/\\<>_#%&*';
    let raf, running = false;
    const run = () => {
      if (running) return;
      running = true;
      if (reduced()) { out.textContent = final; running = false; return; }
      const t0 = performance.now(), dur = 760;
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const keep = Math.floor(p * final.length);
        let s = final.slice(0, keep);
        for (let i = keep; i < final.length; i++) {
          s += final[i] === ' ' ? ' ' : glyphs[(Math.random() * glyphs.length) | 0];
        }
        out.textContent = s;
        if (p < 1) raf = requestAnimationFrame(tick);
        else { out.textContent = final; running = false; }
      };
      raf = requestAnimationFrame(tick);
    };
    scr.addEventListener('mouseenter', run);
    scr.addEventListener('focus', run);
    scr.addEventListener('click', run);
  }

  /* 03 — 3D tilt */
  $$('[data-tilt]').forEach((card) => {
    if (reduced()) return;
    let raf = 0, px = 0, py = 0;
    const apply = () => {
      raf = 0;
      card.style.transform = `perspective(700px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 9).toFixed(2)}deg) translateZ(0)`;
      card.style.setProperty('--mx', (50 + px * 50).toFixed(1) + '%');
      card.style.setProperty('--my', (50 + py * 50).toFixed(1) + '%');
    };
    card.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;   /* no tilt on touch */
      const r = card.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - .5;
      py = (e.clientY - r.top) / r.height - .5;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    let idle = 0;
    const rest = () => {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      card.style.transform = '';
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
      clearTimeout(idle);
    };
    card.addEventListener('pointermove', () => { clearTimeout(idle); idle = setTimeout(rest, 1400); });
    card.addEventListener('pointerleave', rest);
    card.addEventListener('pointercancel', rest);
  });

  /* 04 — gooey plus */
  const goo = $('[data-goo]');
  if (goo) {
    goo.addEventListener('click', () => {
      const on = !goo.classList.contains('on');
      goo.classList.toggle('on', on);
      goo.classList.add('anim');                 /* the goo is the transition, not the resting state */
      clearTimeout(goo._t); goo._t = setTimeout(() => goo.classList.remove('anim'), 560);
      clearTimeout(goo._r); goo._r = setTimeout(() => { goo.classList.remove('on'); goo.setAttribute('aria-pressed','false'); goo.setAttribute('aria-label','Open'); }, 1600);
      goo.setAttribute('aria-pressed', String(on));
      goo.setAttribute('aria-label', on ? 'Close' : 'Open');
    });
  }

  /* 05 — icon swap */
  const menu = $('[data-menu]');
  if (menu) {
    menu.addEventListener('click', () => {
      menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
    });
  }

  /* 06 — error shake */
  const form = $('[data-mail]');
  if (form) {
    const input = $('input', form), msg = $('.msg', form);
    const check = () => {
      const v = input.value.trim();
      form.classList.remove('bad', 'good');
      if (!v) { msg.textContent = ''; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        msg.textContent = 'That address is missing something.';
        void form.offsetWidth;
        form.classList.add('bad');
      } else {
        msg.textContent = 'Good. We reply within one business day.';
        form.classList.add('good');
      }
    };
    input.addEventListener('blur', check);
    input.addEventListener('input', () => { if (form.classList.contains('bad')) form.classList.remove('bad'); });
    form.addEventListener('submit', (e) => { e.preventDefault(); check(); });
  }

  /* 07 — step progress */
  const steps = $('[data-steps]');
  if (steps) {
    const btns = $$('button', steps), fill = $('[data-fill]', steps), dot = $('[data-dot]', steps), note = $('[data-stepnote]', steps);
    const notes = [
      '30 minutes, free. We tell you if we can move the feed.',
      'Week 1–2. Positioning, audience, three pillars, a 90-day plan.',
      'Every week. Posts, reels, replies, published by the same two people.',
      'Every month. One page: what worked, what did not, what changes.'
    ];
    btns.forEach((b, i) => {
      b.addEventListener('click', () => {
        btns.forEach((x) => x.removeAttribute('aria-current'));
        b.setAttribute('aria-current', 'step');
        const p = i / (btns.length - 1);
        fill.style.transform = `scaleX(${p})`;
        dot.style.left = (p * 100) + '%';
        note.textContent = notes[i];
      });
    });
  }

  /* 08 — avatars are CSS */


  /* 10 — zoom through, and it comes back */
  $$('[data-zoom]').forEach((z) => {
    let t;
    z.addEventListener('click', () => {
      const on = !z.classList.contains('on');
      z.classList.toggle('on', on);
      clearTimeout(t);
      if (on) t = setTimeout(() => z.classList.remove('on'), 2400);
    });
  });

  /* 11 — typewriter: types, holds, deletes */
  const typer = $('[data-typer]');
  if (typer) {
    const out = $('[data-typerout]', typer), line = 'FOUNDER-LED STUDIO · CAIRO';
    if (reduced()) out.textContent = line;
    else {
      let i = 0, dir = 1, hold = 0;
      const step = () => {
        if (hold > 0) { hold--; setTimeout(step, 60); return; }
        i += dir;
        out.textContent = line.slice(0, i);
        if (dir > 0 && i >= line.length) { dir = -1; hold = 34; }
        if (dir < 0 && i <= 0) { dir = 1; hold = 12; }
        setTimeout(step, dir > 0 ? 55 : 26);
      };
      setTimeout(step, 500);
    }
  }

  /* 12 — line draw on entry */
  const orbit = $('.orbit'), redraw2 = $('[data-redraw2]');
  const drawOrbit = () => { if (!orbit) return; orbit.classList.remove('drawn'); void orbit.getBoundingClientRect(); orbit.classList.add('drawn'); };
  if (orbit) {
    if (reduced()) orbit.classList.add('drawn');
    else if ('IntersectionObserver' in window) {
      const io3 = new IntersectionObserver((rows) => rows.forEach(r => { if (r.isIntersecting) { io3.unobserve(r.target); drawOrbit(); } }), { threshold: .5 });
      io3.observe(orbit);
    } else drawOrbit();
    if (redraw2) redraw2.addEventListener('click', drawOrbit);
  }

  /* 13 — flip, returns on its own */
  $$('[data-flip2]').forEach((c) => {
    let t;
    c.addEventListener('click', () => {
      const on = c.getAttribute('aria-pressed') !== 'true';
      c.setAttribute('aria-pressed', String(on));
      clearTimeout(t);
      t = setTimeout(() => c.setAttribute('aria-pressed', 'false'), 3200);
    });
  });

  /* 09 — drag to organize */
  const list = $('[data-drag]');
  if (list) {
    const live = $('[data-draglive]');
    const items = () => $$('li', list);
    const renumber = () => items().forEach((li, i) => { $('.n', li).textContent = String(i + 1).padStart(2, '0'); });
    const say = (li) => { if (live) live.textContent = `${$('.t', li).textContent} is now ${$('.n', li).textContent}`; };

    const move = (li, dir) => {
      const all = items(), i = all.indexOf(li), j = i + dir;
      if (j < 0 || j >= all.length) return;
      if (dir < 0) list.insertBefore(li, all[j]);
      else list.insertBefore(all[j], li);
      renumber();
      li.focus();
      say(li);
    };

    items().forEach((li) => {
      li.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp') { e.preventDefault(); move(li, -1); }
        if (e.key === 'ArrowDown') { e.preventDefault(); move(li, 1); }
      });

      li.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        if (reduced()) return;               /* keyboard path still works */
        const all = items();
        const startY = e.clientY;
        let offset = 0, target = all.indexOf(li);
        li.setPointerCapture(e.pointerId);
        li.classList.add('dragging');

        const onMove = (ev) => {
          offset = ev.clientY - startY;
          li.style.transform = `translateY(${offset}px)`;
          const rowH = li.offsetHeight + 8;
          const want = Math.max(0, Math.min(all.length - 1, all.indexOf(li) + Math.round(offset / rowH)));
          if (want !== target) {
            const from = all.indexOf(li);
            all.forEach((other, k) => {
              if (other === li) return;
              const shift = (k > from && k <= want) ? -rowH : (k < from && k >= want) ? rowH : 0;
              other.style.transform = shift ? `translateY(${shift}px)` : '';
            });
            target = want;
          }
        };

        const onUp = () => {
          li.removeEventListener('pointermove', onMove);
          li.removeEventListener('pointerup', onUp);
          li.removeEventListener('pointercancel', onUp);
          const rowH = li.offsetHeight + 8;
          li.style.transform = '';
          all.forEach((other) => { if (other !== li) other.style.transform = ''; });
          li.classList.remove('dragging');
          const ref = all[target];
          if (ref && ref !== li) {
            if (target > all.indexOf(li)) list.insertBefore(li, ref.nextSibling);
            else list.insertBefore(li, ref);
          }
          renumber();
          say(li);
          void rowH;
        };

        li.addEventListener('pointermove', onMove);
        li.addEventListener('pointerup', onUp);
        li.addEventListener('pointercancel', onUp);
      });
    });
  }
})();
