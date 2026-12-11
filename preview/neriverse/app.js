const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.matchMedia('(max-width: 900px)').matches;
const hasHover = window.matchMedia('(hover: hover)').matches;


/* ---------- opening scene ---------- */
(function intro(){
  const ld = document.getElementById('loader');
  if (!ld) return;
  const finish = () => { ld.classList.add('done'); document.documentElement.classList.remove('is-loading'); };
  if (reduced) { finish(); return; }
  let seen = false;
  try { seen = sessionStorage.getItem('nrv_intro') === '1'; } catch (e) {}
  if (seen) { finish(); return; }
  document.documentElement.classList.add('is-loading');
  /* Absolute start times, so no relative offset can move a beat.
     0.00 core appears -> 0.30 core holds its size
     0.25 core expands to fill -> 0.95
     0.35 wordmark in -> 0.60, holds at full opacity until 1.10
     1.10 wordmark out -> 1.30
     1.25 overlay out -> 1.50 */
  const tl = gsap.timeline({ onComplete: () => { try { sessionStorage.setItem('nrv_intro', '1'); } catch (e) {} finish(); },
    defaults: { ease: 'power3.out' } });
  tl.to(ld.querySelector('.ld-core'), { scale: 1, duration: .3, ease: 'power2.out' }, 0)
    .to(ld.querySelector('.ld-core'), { scale: 34, duration: .7, ease: 'expo.inOut' }, .25)
    .to(ld.querySelector('.ld-name'), { opacity: 1, duration: .25 }, .35)
    .to(ld.querySelector('.ld-name'), { opacity: 0, duration: .2 }, 1.1)
    .to(ld, { opacity: 0, duration: .25 }, 1.25)
    .add(() => ld.classList.add('done'));
})();

/* ---------- WebGL field ---------- */
(function field() {
  const cv = document.getElementById('gl');
  if (!cv) return;
  const gl = cv.getContext('webgl', { antialias: false, alpha: true, powerPreference: 'low-power' });
  if (!gl) { cv.style.display = 'none'; return; }
  const vs = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
  const fs = `
  precision mediump float;
  uniform vec2 uRes; uniform float uTime; uniform float uScroll;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y);
  }
  float fbm(vec2 p){
    float v=0., a=.5;
    for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.02; a*=.5; }
    return v;
  }
  void main(){
    vec2 uv = gl_FragCoord.xy/uRes.xy;
    vec2 p = (gl_FragCoord.xy - .5*uRes.xy)/uRes.y;
    float t = uTime*.08;
    vec2 q = vec2(fbm(p*1.4 + vec2(t, -t)), fbm(p*1.4 + vec2(4.2-t, 1.7+t)));
    float n = fbm(p*1.7 + q*1.6 + vec2(0., uScroll*.9));
    vec3 ink = vec3(0.953,0.933,0.894);
    vec3 sig = vec3(0.77,0.33,0.17);
    vec3 col = mix(ink, sig, smoothstep(.45,1.05,n)*.30);
    float glow = smoothstep(.35,.0,distance(uv, vec2(.72,.78-uScroll*.15)));
    col += sig*glow*.22;
    float vig = smoothstep(1.25,.25,length(uv-.5));
    col *= .86 + .18*vig;
    gl_FragColor = vec4(col, 1.);
  }`;
  const mk = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); return sh; };
  const prog = gl.createProgram();
  gl.attachShader(prog, mk(gl.VERTEX_SHADER, vs));
  gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(prog); gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uScroll = gl.getUniformLocation(prog, 'uScroll');
  let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.6);
  function size() {
    cv.width = Math.floor(innerWidth * dpr); cv.height = Math.floor(innerHeight * dpr);
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(uRes, cv.width, cv.height);
  }
  size(); addEventListener('resize', size);
  let t0 = performance.now(), sy = 0;
  function loop(now) {
    gl.uniform1f(uTime, (now - t0) / 1000);
    gl.uniform1f(uScroll, sy);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    requestAnimationFrame(loop);
  }
  if (!reduced) requestAnimationFrame(loop); else { gl.uniform1f(uTime, 2); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  addEventListener('scroll', () => { sy = scrollY / Math.max(1, document.body.scrollHeight - innerHeight); }, { passive: true });
})();

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, smoothWheel: true });
  lenis.on('scroll', () => ScrollTrigger.update());
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- motion ---------- */
gsap.registerPlugin(ScrollTrigger);
if (reduced) {
  gsap.set('.hero h1 .line, .reveal', { clearProps: 'all', opacity: 1, y: 0, clipPath: 'none' });
} else {
  gsap.set('.hero h1 .line', { clipPath: 'inset(105% 0% 0% 0%)' });
  gsap.to('.hero h1 .line', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out', stagger: 0.12, delay: 0.15 });
  gsap.from('.reveal', { y: 26, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.55 });

  gsap.to('.mq-track', { xPercent: -50, duration: 26, ease: 'none', repeat: -1 });

  document.querySelectorAll('.kinetic-2').forEach((el) => {
    gsap.from(el, {
      y: 60, opacity: 0, duration: 1.1, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%' },
    });
  });

  document.querySelectorAll('.work .w').forEach((el, i) => {
    gsap.from(el, {
      y: 80, opacity: 0, duration: 1, ease: 'expo.out', delay: i * 0.06,
      scrollTrigger: { trigger: el, start: 'top 90%' },
    });
    gsap.to(el.querySelector('.art'), {
      yPercent: -8, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = +el.dataset.count;
    const isAr = document.documentElement.lang === 'ar';
    const suffix = (el.dataset.suffix === 'h' && isAr) ? '' : (el.dataset.suffix || '');
    const digits = (n) => String(n); // Latin numerals in every language (site rule)
    const o = { v: 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 92%', once: true,
      onEnter: () => gsap.to(o, {
        v: target, duration: 1.6, ease: 'power2.out',
        onUpdate: () => { el.textContent = digits(Math.round(o.v)) + suffix; },
      }),
    });
  });

  if (!isMobile) {
    const track = document.querySelector('.track');
    const pin = document.querySelector('.pin');
    const dist = () => track.scrollWidth - innerWidth + 68;
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: pin, start: 'top top', end: () => '+=' + dist(),
        pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1,
      },
    });
  }
}

/* ---------- orb: light core + orbits ---------- */
(function orb(){
  const el = document.querySelector('.orb'); if (!el || reduced) return;
  const core = el.querySelector('.core');
  const rings = el.querySelectorAll('.ring');
  const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 };
  gsap.fromTo(core, { scale: .86 }, { scale: 1.18, ease: 'none', scrollTrigger: st });
  gsap.fromTo(el, { y: 0 }, { y: -90, ease: 'none', scrollTrigger: st });
  // light gathers, then gravity tightens the orbits onto the core
  rings.forEach((r, i) => {
    gsap.fromTo(r, { scale: 1.28, rotate: 0, opacity: .35 },
      { scale: 1, rotate: i % 2 ? -24 : 32, opacity: .85, ease: 'none', scrollTrigger: st });
  });
  gsap.to(el, { opacity: .55, ease: 'none', scrollTrigger: { trigger: '.hero', start: '40% top', end: 'bottom top', scrub: true } });
})();

/* ---------- cursor ---------- */
if (hasHover && !reduced) {
  const cur = document.getElementById('cursor');
  const xTo = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' });
  const yTo = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('mousemove', (e) => { xTo(e.clientX); yTo(e.clientY); });
  const label = cur.querySelector('span');
  document.querySelectorAll('a, button, .card, .w').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cur.classList.add('big');
      const txt = el.dataset.cursorText || '';
      if (label) label.textContent = txt;
      cur.classList.toggle('has-label', !!txt);
    });
    el.addEventListener('mouseleave', () => {
      cur.classList.remove('big', 'has-label');
      if (label) label.textContent = '';
    });
  });
}

/* ---------- nav ---------- */
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(t, { offset: -20 });
    else t.scrollIntoView({ behavior: 'smooth' });
  });
});

/* scroll helper for capture */
const yq = new URLSearchParams(location.search).get('y');
if (yq !== null) { window.addEventListener('load', () => { setTimeout(() => {
  if (lenis) lenis.scrollTo(+yq, { immediate: true }); else window.scrollTo(0, +yq);
  ScrollTrigger.refresh();
}, 700); }); }

/* demo hook for stills: ?cursor=book|see pins the cursor so it can be captured */
(function demoCursor(){
  const m = location.search.match(/[?&]cursor=(\w+)/); if (!m) return;
  const cur = document.getElementById('cursor'); if (!cur) return;
  const label = cur.querySelector('span');
  cur.classList.add('big', 'has-label', 'demo');
  const l = document.documentElement.lang;
  if (label) label.textContent = m[1] === 'see' ? (l === 'ar' ? 'شاهد' : l === 'fr' ? 'Voir' : 'See') : (l === 'ar' ? 'احجز' : l === 'fr' ? 'Réserver' : 'Book');
})();

/* ---------- sun + orbits (hero) ---------- */
(function sunOrbits(){
  const sun = document.querySelector('.sun2'); if (!sun) return;
  // Visual periods: log-compressed real orbital periods (88 .. 60190 days).
  // t = (ln P - ln 88)/(ln 60190 - ln 88); period = 14s + 76s*t  (order preserved, difference readable)
  const orbits = [
    {rx:.150, ry:.050, rot:-14, w:14, sp:14.0, cls:'p-mercury', phase:0.4},
    {rx:.191, ry:.064, rot:9,   w:20, sp:24.9, cls:'p-venus',   phase:2.3},
    {rx:.230, ry:.079, rot:-22, w:21, sp:30.6, cls:'p-earth',   phase:4.1},
    {rx:.268, ry:.093, rot:14,  w:16, sp:37.9, cls:'p-mars',    phase:1.1},
    {rx:.314, ry:.112, rot:-8,  w:38, sp:59.4, cls:'p-jupiter', phase:5.0},
    {rx:.354, ry:.131, rot:20,  w:33, sp:70.0, cls:'p-saturn',  phase:0.9},
    {rx:.391, ry:.151, rot:-26, w:24, sp:82.2, cls:'p-uranus',  phase:3.4},
    {rx:.426, ry:.172, rot:11,  w:23, sp:90.0, cls:'p-neptune', phase:2.0}
  ];
  const planets = orbits.map(o => {
    const el = document.createElement('div');
    el.className = 'planet ' + o.cls;
    el.style.width = el.style.height = o.w + 'px';
    sun.appendChild(el);
    return Object.assign({el, a:o.phase}, o);
  });
  function place(){
    const w = sun.clientWidth, cx = w/2, cy = sun.clientHeight/2;
    planets.forEach(p => {
      const rad = p.rot * Math.PI/180;
      const x0 = p.rx*w*Math.cos(p.a), y0 = p.ry*w*Math.sin(p.a);
      p.el.style.left = (cx + x0*Math.cos(rad) - y0*Math.sin(rad)) + 'px';
      p.el.style.top  = (cy + x0*Math.sin(rad) + y0*Math.cos(rad)) + 'px';
      const back = Math.sin(p.a) < 0;
      p.el.style.zIndex = back ? 1 : 5;
      p.el.style.opacity = back ? .72 : 1;
      p.el.style.filter = back ? 'blur(.6px)' : 'none';
    });
  }
  place(); addEventListener('resize', place);
  if (!reduced) {
    const t0 = performance.now();
    (function loop(t){
      const dt = (t - t0)/1000;
      planets.forEach(p => { p.a = p.phase + dt*(Math.PI*2/p.sp); });
      place(); requestAnimationFrame(loop);
    })(t0);
  }
  // gravity: rings tighten onto the core on scroll
  if (reduced) return;
  const rings = sun.querySelectorAll('.rings g');
  const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 };
  gsap.fromTo(sun, { scale: 1 }, { scale: 1.14, y: -60, ease: 'none', scrollTrigger: st });
  rings.forEach((r, i) => {
    gsap.fromTo(r, { scale: 1.32, rotate: i % 2 ? -18 : 22 },
      { scale: .92, rotate: 0, ease: 'none', scrollTrigger: st });
  });
  gsap.to(sun, { opacity: .5, ease: 'none', scrollTrigger: { trigger: '.hero', start: '45% top', end: 'bottom top', scrub: true } });
})();

/* ---------- header: nav light, search, morph menu ---------- */
(function uiLight(){
  const nav = document.getElementById('nav');
  const glow = document.getElementById('navGlow');
  const links = nav ? [...nav.querySelectorAll('a')] : [];
  const searchBtn = document.getElementById('searchOpen');
  const searchLayer = document.getElementById('searchLayer');
  const searchInput = document.getElementById('searchInput');
  const searchClose = document.getElementById('searchClose');
  const menuBtn = document.getElementById('menuBtn');
  const menuLayer = document.getElementById('menuLayer');

  /* --- nav: light that follows the pointer --- */
  function moveGlowTo(x, w){
    if (!glow) return;
    glow.style.width = w + 'px';
    glow.style.transform = `translateX(${Math.round(x - w/2)}px)`;
    glow.classList.add('on');
  }
  function snapToActive(){
    const a = links.find(l => l.getAttribute('aria-current') === 'true');
    if (!a) { glow && glow.classList.remove('on'); return; }
    moveGlowTo(a.offsetLeft + a.offsetWidth/2, a.offsetWidth + 10);
  }
  if (nav && glow){
    nav.addEventListener('pointermove', (e) => {
      const r = nav.getBoundingClientRect();
      moveGlowTo(e.clientX - r.left, 46);
    });
    links.forEach(a => {
      a.addEventListener('pointerenter', () => moveGlowTo(a.offsetLeft + a.offsetWidth/2, a.offsetWidth + 10));
    });
    nav.addEventListener('pointerleave', snapToActive);
  }

  /* --- active section --- */
  const secs = ['services','work','studio','contact']
    .map(id => document.getElementById(id)).filter(Boolean);
  if (secs.length && 'IntersectionObserver' in window){
    const io = new IntersectionObserver((ents) => {
      ents.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(l => l.setAttribute('aria-current', String(l.getAttribute('href') === '#' + en.target.id)));
        snapToActive();
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    secs.forEach(s => io.observe(s));
  }

  /* --- search: point of light -> bar --- */
  function origin(el, layer){
    const r = el.getBoundingClientRect();
    layer.style.setProperty('--ox', Math.round(r.left + r.width/2) + 'px');
    layer.style.setProperty('--oy', Math.round(r.top + r.height/2) + 'px');
  }
  const INDEX = [
    {k:'services strategy content production', h:'services'},
    {k:'work case files campaigns', h:'work'},
    {k:'studio founders team about', h:'studio'},
    {k:'contact book a call', h:'contact'}
  ];
  function openSearch(){
    if (!searchLayer) return;
    origin(searchBtn, searchLayer);
    searchLayer.classList.add('open');
    searchLayer.removeAttribute('inert');
    searchLayer.setAttribute('aria-hidden','false');
    document.documentElement.classList.add('search-open');
    setTimeout(() => searchInput && searchInput.focus(), 240);
  }
  function closeSearch(){
    if (!searchLayer || !searchLayer.classList.contains('open')) return;
    searchLayer.classList.remove('open');
    searchLayer.setAttribute('inert','');
    searchLayer.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('search-open');
  }
  searchBtn && searchBtn.addEventListener('click', openSearch);
  searchClose && searchClose.addEventListener('click', closeSearch);
  searchLayer && searchLayer.addEventListener('click', (e) => { if (e.target === searchLayer) closeSearch(); });
  searchInput && searchInput.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const q = searchInput.value.trim().toLowerCase();
    if (!q) return;
    const hit = INDEX.find(i => i.k.includes(q));
    if (hit) { closeSearch(); location.hash = '#' + hit.h; }
  });

  /* --- menu: light expands, bars morph --- */
  function openMenu(){
    if (!menuLayer) return;
    origin(menuBtn, menuLayer);
    menuLayer.classList.add('open');
    menuLayer.removeAttribute('inert');
    menuLayer.setAttribute('aria-hidden','false');
    document.documentElement.classList.add('menu-open');
    menuBtn.setAttribute('aria-expanded','true');
  }
  function closeMenu(){
    if (!menuLayer || !menuLayer.classList.contains('open')) return;
    menuLayer.classList.remove('open');
    menuLayer.setAttribute('inert','');
    menuLayer.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded','false');
  }
  menuBtn && menuBtn.addEventListener('click', () => {
    menuLayer.classList.contains('open') ? closeMenu() : openMenu();
  });
  menuLayer && menuLayer.querySelectorAll('.menu-links a').forEach(a => {
    a.addEventListener('click', () => closeMenu());
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape'){ closeSearch(); closeMenu(); }
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)){ e.preventDefault(); openSearch(); }
  });

  /* --- capture hooks: ?ui=nav|search|menu --- */
  const m = location.search.match(/[?&]ui=(\w+)/);
  if (m){
    if (m[1] === 'search') setTimeout(openSearch, 700);
    if (m[1] === 'menu') setTimeout(openMenu, 700);
    if (m[1] === 'nav'){
      const a = links.find(l => l.getAttribute('href') === '#work');
      if (a){ a.setAttribute('aria-current','true'); setTimeout(snapToActive, 300); }
    }
  }
  if (m && m[1] === 'menu') {}
})();

/* header gets a surface once the page moves */
(()=>{const bar=document.querySelector('.top');if(!bar)return;
  const upd=()=>bar.classList.toggle('scrolled',scrollY>36);
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd,{passive:true});upd();})();
