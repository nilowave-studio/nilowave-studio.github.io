/* Warakeet — scroll choreography */
const W = innerWidth, H = innerHeight;
const portrait = W / H < 0.95;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = t => t * t * (3 - 2 * t);

/* ---------- three.js depth layers ---------- */
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(W, H);
document.getElementById('bg').appendChild(renderer.domElement);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(34, W / H, 0.1, 140);
const L = new THREE.TextureLoader();
function plane(tex, w, h, z, x, y, op) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: op, depthWrite: false }));
  m.position.set(x, y, z); scene.add(m); return m;
}
const cv = document.createElement('canvas'); cv.width = cv.height = 128;
const c2 = cv.getContext('2d'); const gr = c2.createRadialGradient(64, 64, 4, 64, 64, 62);
gr.addColorStop(0, 'rgba(22,38,28,.55)'); gr.addColorStop(.55, 'rgba(22,38,28,.2)'); gr.addColorStop(1, 'rgba(22,38,28,0)');
c2.fillStyle = gr; c2.fillRect(0, 0, 128, 128);
const shTex = new THREE.CanvasTexture(cv);
function shadow(x, y, w, h, z, op) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: shTex, transparent: true, opacity: op, depthWrite: false }));
  m.position.set(x, y, z); scene.add(m);
}
/* depth order: paper(-7) far garden(-5.2) mid garden(-3.2) card(0.35) near reeds(1.7) + parrot DOM(3) */
L.load('paper.webp', t => { t.minFilter = THREE.LinearFilter; plane(t, 40, 23, -7.0, 0, 0, 1); });
L.load('garden_far.webp', t => { t.minFilter = THREE.LinearFilter; plane(t, 34, 19.2, -5.2, 0, 0.35, 0.92); });
L.load('garden_mid.webp', t => { t.minFilter = THREE.LinearFilter; plane(t, 24, 13.6, -3.2, 0, -0.85, 0.22); });
L.load('moon.webp', t => { t.minFilter = THREE.LinearFilter; plane(t, 3.6, 2.6, -6.3, 3.1, 1.7, 0.55); });
L.load('cover1.webp', t => {
  t.minFilter = THREE.LinearFilter;
  const m = plane(t, portrait ? 0.72 : 1.02, portrait ? 0.90 : 1.28, 0.35, portrait ? 1.28 : 1.86, portrait ? -1.95 : -0.74, 1);
  if (portrait) m.visible = false;
});
L.load(portrait ? 'garden_near_m.webp' : 'garden_near.webp', t => {
  t.minFilter = THREE.LinearFilter;
  if (portrait) plane(t, 12, 1.75, 1.7, 0, -1.28, 1);
  else plane(t, 20, 6.6, 1.7, 0, -2.75, 1);
});
shadow(1.86, -1.46, 1.3, 0.26, 0.30, 0.85);
shadow(2.12, 0.02, 1.5, 0.28, -1.05, 0.40);

let mx = 0, my = 0, scrollP = 0;
addEventListener('mousemove', e => {
  mx = clamp((e.clientX / W - 0.5) * 2, -1, 1);
  my = clamp((e.clientY / H - 0.5) * 2, -1, 1);
});

/* ---------- text splitting ---------- */
const revs = [...document.querySelectorAll('.rev')].map(el => {
  const words = el.textContent.trim().replace(/\s+/g, ' ').split(' ');
  el.innerHTML = words.map(w => '<span class="w"><span class="wi">' + w + '</span></span>').join(' ');
  return { el, items: [...el.querySelectorAll('.wi')] };
});
const blocks = [...document.querySelectorAll('.rv')];
blocks.forEach(b => { b.style.willChange = 'transform,opacity'; });

/* ---------- svg line drawing ---------- */
const draws = [...document.querySelectorAll('.draw svg')].map(svg => {
  const ps = [...svg.querySelectorAll('path,rect,circle,line')];
  ps.forEach(p => {
    let len = 0;
    try { len = p.getTotalLength(); } catch (e) { }
    if (!len) { p.style.strokeDasharray = 'none'; return; }
    p.style.strokeDasharray = len + ' ' + len;
    p.style.strokeDashoffset = len;
    p.__len = len;
  });
  return { svg, ps: ps.filter(p => p.__len) };
});

/* ---------- scroll elements ---------- */
const fanEl = document.getElementById('fan');
const medalRing = document.querySelector('#medal .ring');
const medal2Ring = document.querySelector('#medal2 .ring');
const pGold = document.querySelector('#parrot .pgold');
const parrotEl = document.getElementById('parrot');
const barEl = document.querySelector('#bar i');
const edges = [...document.querySelectorAll('.edge')];
const trans = [...document.querySelectorAll('.trans')];

/* parrot flight path: [pageProgress, viewportX, viewportY, scale, rot, opacity] */
const KF_D = [
  [0.00, .72, .33, 1.00, 0, 1],
  [0.05, .72, .32, 1.02, -1.5, 1],
  [0.13, .95, .02, .72, 20, 0],
  [0.19, .92, .02, .70, 24, 0],
  [0.225, .10, .68, .52, -16, .95],
  [0.29, .44, .36, .58, -8, 1],
  [0.355, .88, .14, .50, 14, 0],
  [0.42, .90, .08, .48, 18, 0],
  [0.455, .12, .56, .62, -20, 1],
  [0.53, .42, .34, .66, -10, 1],
  [0.60, .82, .20, .58, 8, 1],
  [0.645, .97, .13, .50, 16, 0],
  [0.70, .97, .10, .48, 18, 0],
  [0.82, .82, .13, .58, 10, 0],
  [0.885, .56, .29, .78, -4, 1],
  [1.10, .50, .32, .84, -2, 1],
  [1.30, .50, .30, .84, 0, 1]
];
const KF_M = [
  [0.00, .50, .19, 1.00, 0, 1],
  [0.05, .50, .18, 1.02, -2, 1],
  [0.13, .95, .01, .70, 20, 0],
  [0.19, .92, .01, .70, 24, 0],
  [0.225, .12, .10, .44, -14, .95],
  [0.29, .50, .07, .46, -8, 1],
  [0.355, .90, .05, .42, 12, 0],
  [0.42, .90, .04, .42, 16, 0],
  [0.455, .14, .09, .46, -16, 1],
  [0.53, .46, .07, .48, -10, 1],
  [0.60, .84, .05, .44, 8, 1],
  [0.645, .97, .04, .42, 14, 0],
  [0.70, .97, .04, .42, 16, 0],
  [0.82, .82, .08, .50, 10, 0],
  [0.885, .56, .24, .70, -4, 1],
  [1.10, .50, .30, .76, -2, 1],
  [1.30, .50, .28, .76, 0, 1]
];
const KF = portrait ? KF_M : KF_D;
function kfAt(p) {
  let i = 0;
  while (i < KF.length - 2 && p > KF[i + 1][0]) i++;
  const a = KF[i], b = KF[i + 1];
  const t = smooth(clamp((p - a[0]) / Math.max(1e-4, b[0] - a[0])));
  const o = [];
  for (let k = 1; k < 6; k++) o.push(a[k] + (b[k] - a[k]) * t);
  return o;
}


/* keep the parrot out of every card and every line of text */
const PROT = '.sec-h,.sec-l,.cards,.g3,.end .inner h2,.end .inner .t';
function safeY(px, pw, py, ph) {
  const els = [...document.querySelectorAll(PROT)];
  const hit = r => !(r.right < px - pw / 2 || r.left > px + pw / 2);
  const cands = [py];
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (!hit(r) || r.bottom < -200 || r.top > H + 200) continue;
    cands.push(r.top - ph / 2 - 16, r.bottom + ph / 2 + 16);
  }
  let best = null, bestD = 1e9;
  for (const c of cands) {
    const y = Math.max(ph / 2 + 6, Math.min(H - ph / 2 - 6, c));
    let ok = true;
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (!hit(r)) continue;
      if (y + ph / 2 > r.top - 12 && y - ph / 2 < r.bottom + 12) { ok = false; break; }
    }
    if (ok && Math.abs(y - py) < bestD) { bestD = Math.abs(y - py); best = y; }
  }
  return best;
}

function prog(el, lead, span) {
  const r = el.getBoundingClientRect();
  return clamp((H * lead - r.top) / (H * span));
}

function tick() {
  const t = performance.now() / 1000;
  const docH = Math.max(1, document.documentElement.scrollHeight - H);
  const pp = clamp(scrollY / docH);
  scrollP = clamp(scrollY / Math.max(1, H * 3));

  /* 3d camera */
  const drift = reduce ? 0 : Math.sin(t * 0.5) * 0.05;
  cam.position.x = 0.55 + (reduce ? 0 : mx * 0.42) + scrollP * 0.30 + drift;
  cam.position.y = 0.18 - (reduce ? 0 : my * 0.22) + scrollP * 0.55;
  cam.position.z = (portrait ? 7.2 : 6.0) - scrollP * 1.6;
  cam.lookAt(-0.15, -0.05 + scrollP * 0.2, 0);
  renderer.render(scene, cam);

  /* progress bar */
  barEl.style.width = (pp * 100).toFixed(2) + '%';

  /* rotating ornament */
  if (fanEl) fanEl.style.transform = 'rotate(' + (scrollY * 0.035).toFixed(2) + 'deg)';
  if (medalRing) medalRing.style.transform = 'rotate(' + (scrollY * 0.22).toFixed(2) + 'deg)';
  if (medal2Ring) medal2Ring.style.transform = 'rotate(' + (-scrollY * 0.16).toFixed(2) + 'deg)';

  /* edge parallax */
  for (const e of edges) {
    const r = e.getBoundingClientRect();
    const d = (H / 2 - (r.top + r.height / 2)) * 0.10;
    e.style.transform = 'translate3d(0,' + d.toFixed(1) + 'px,0)';
  }

  /* transitions open */
  for (const e of trans) {
    const p = prog(e, 0.95, 0.55);
    e.style.transform = 'scaleX(' + (0.35 + 0.65 * p).toFixed(3) + ')';
    e.style.opacity = (0.15 + 0.85 * p).toFixed(2);
  }

  /* gold line drawing */
  for (const d of draws) {
    const p = prog(d.svg, 0.94, 0.62);
    const n = d.ps.length;
    const total = n + 0.55 * (n - 1);
    for (let i = 0; i < n; i++) {
      const pi = clamp(p * total - 0.55 * i);
      d.ps[i].style.strokeDashoffset = (d.ps[i].__len * (1 - pi)).toFixed(1);
    }
  }

  /* word reveal */
  for (const rv of revs) {
    const p = prog(rv.el, 0.93, 0.5);
    const n = rv.items.length;
    const total = n + 0.7 * (n - 1);
    for (let i = 0; i < n; i++) {
      const pi = clamp(p * total - 0.7 * i);
      const el = rv.items[i];
      el.style.opacity = pi.toFixed(3);
      el.style.transform = 'translate3d(0,' + ((1 - pi) * 26).toFixed(1) + 'px,0)';
    }
  }

  /* block reveal */
  for (const b of blocks) {
    const p = prog(b, 0.92, 0.5);
    b.style.opacity = (0.05 + 0.95 * p).toFixed(3);
    b.style.transform = 'translate3d(0,' + ((1 - p) * 30).toFixed(1) + 'px,0)';
  }

  /* parrot flight */
  const st = clamp(scrollY / Math.max(1, H * 3), 0, 1.3);
  const k = kfAt(st);
  if (pGold) {
    const greenTop = document.getElementById('why').getBoundingClientRect().top;
    pGold.style.opacity = clamp((k[1] * H - greenTop) / 46).toFixed(3);
  }
  const wob = reduce ? 0 : Math.sin(t * 5.5) * 2.6;
  const pulse = reduce ? 1 : 1 + Math.sin(t * 5.5) * 0.014;
  const px = k[0] * W, py = k[1] * H, s = k[2] * pulse, rot = k[3] + wob;
  const pw = (portrait ? 170 : 300) * s, ph = (portrait ? 230 : 404) * s;
  const sy = safeY(px, pw, py, ph);
  const op = sy === null ? 0 : k[4];
  const yy = sy === null ? py : sy;
  parrotEl.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + yy.toFixed(1) + 'px,0) translate(-50%,-50%) scale(' + s.toFixed(3) + ') rotate(' + rot.toFixed(2) + 'deg)';
  parrotEl.style.opacity = op.toFixed(3);

  requestAnimationFrame(tick);
}

/* initial state so nothing flashes */
for (const rv of revs) for (const i of rv.items) { i.style.opacity = 0; i.style.transform = 'translate3d(0,26px,0)'; }
for (const b of blocks) { b.style.opacity = 0.05; b.style.transform = 'translate3d(0,30px,0)'; }
tick();

const q = new URLSearchParams(location.search);
if (q.has('y')) scrollTo(0, parseInt(q.get('y')));
setTimeout(() => { window.__ready = true; }, 1200);
