(function(){
  var body = document.body;
  var words = [].slice.call(document.querySelectorAll('.word'));
  var products = [].slice.call(document.querySelectorAll('.product'));

  function setState(name){
    body.setAttribute('data-state', name);
    words.forEach(function(w){ w.setAttribute('aria-pressed', String(w.dataset.target === name)); });
    products.forEach(function(p){ p.classList.toggle('is-on', p.dataset.for === name); });
  }

  words.forEach(function(w){
    w.addEventListener('mouseenter', function(){ setState(w.dataset.target); });
    w.addEventListener('focus', function(){ setState(w.dataset.target); });
    w.addEventListener('click', function(e){ e.preventDefault(); setState(w.dataset.target); });
  });

  var light = document.querySelector('.light');
  var tx = window.innerWidth * 0.5, ty = window.innerHeight * 0.26;
  var cx = tx, cy = ty;
  var coarse = window.matchMedia('(hover:none)').matches;

  function paint(){
    light.style.setProperty('--lx', cx + 'px');
    light.style.setProperty('--ly', cy + 'px');
  }

  window.addEventListener('pointermove', function(e){
    if (e.pointerType === 'touch') { coarse = false; }
    tx = e.clientX; ty = e.clientY;
  }, {passive:true});

  var t0 = 0;
  function frame(ts){
    if (!t0) t0 = ts;
    if (coarse){
      var t = (ts - t0) / 1000;
      tx = window.innerWidth * (0.5 + 0.30 * Math.sin(t * 0.22));
      ty = window.innerHeight * (0.26 + 0.09 * Math.sin(t * 0.31 + 1.1));
    }
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;
    paint();
    requestAnimationFrame(frame);
  }
  paint();
  requestAnimationFrame(frame);

  var q = new URLSearchParams(location.search);
  if (q.get('state')) setState(q.get('state'));
  /* ?static=1 is for still review: no transitions, so a screenshot shows the settled state */
  if (q.get('static')) {
    var st = document.createElement('style');
    st.textContent = '*{transition:none !important;animation:none !important}';
    document.head.appendChild(st);
  }
})();
