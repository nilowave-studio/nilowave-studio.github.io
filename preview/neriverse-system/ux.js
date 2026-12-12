/* NERIVERSE system page · stage 1 micro-interactions.
   Transform and opacity only, one orange, and every movement has a still version
   under prefers-reduced-motion. Nothing here changes copy or layout. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');

  /* the four steps: the rule above each one draws in and the number takes the orange */
  const steps = [...document.querySelectorAll('.step')];
  if (steps.length) {
    steps.forEach((s, i) => s.style.setProperty('--sd', (i * 110) + 'ms'));
    const on = (el) => el.classList.add('on');
    if (calm.matches || !('IntersectionObserver' in window)) steps.forEach(on);
    else {
      const io = new IntersectionObserver((rows) => {
        rows.forEach((r) => { if (r.isIntersecting) { on(r.target); io.unobserve(r.target); } });
      }, { threshold: 0.4 });
      steps.forEach((s) => io.observe(s));
    }
  }

  /* the five service rows: on touch the line arrives with the row, not with a tap */
  const prows = [...document.querySelectorAll('.prow')];
  if (prows.length) {
    if (calm.matches || !('IntersectionObserver' in window)) prows.forEach((r) => r.classList.add('on'));
    else {
      const io2 = new IntersectionObserver((rows) => {
        rows.forEach((r) => { if (r.isIntersecting) { r.target.classList.add('on'); io2.unobserve(r.target); } });
      }, { threshold: 0.25 });
      prows.forEach((r) => io2.observe(r));
    }
  }
})();
