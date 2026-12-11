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
})();
