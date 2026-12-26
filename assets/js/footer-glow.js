/* Footer glow: a gold radial layer that follows the pointer.
   Still glow over the brand row on a phone or with reduced motion. */
(function(){
  var f = document.querySelector('footer'); if (!f) return;
  if (f.querySelector('.nf-glow')) return;
  var g = document.createElement('div');
  g.className = 'nf-glow'; g.setAttribute('aria-hidden', 'true');
  f.insertBefore(g, f.firstChild);
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine  = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (still.matches || !fine.matches) { f.classList.add('nf-live'); return; }
  var raf = 0, ax = 0, ay = 0;
  function paint(){ raf = 0; f.style.setProperty('--nf-x', ax + 'px'); f.style.setProperty('--nf-y', ay + 'px'); }
  f.addEventListener('pointermove', function(e){
    var r = f.getBoundingClientRect();
    ax = e.clientX - r.left; ay = e.clientY - r.top;
    f.classList.remove('nf-away');
    f.classList.add('nf-live');
    if (!raf) raf = window.requestAnimationFrame(paint);
  }, { passive: true });
  f.addEventListener('pointerleave', function(){ f.classList.add('nf-away'); });
})();
