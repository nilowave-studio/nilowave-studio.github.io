// The Loom — Nilowave preview
// Drag along a band of stone and a Nile frieze is carved under your finger.
// The carving is a height map cut in the browser and lit by a low raking light,
// so what you see is relief, not a drawing of relief.

import * as THREE from './vendor/three/three.module.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const COLS = 14;              // motif slots along the band
const TEX_W = 1536, TEX_H = 1152;
const BAND_W = 16, BAND_H = 12;
const FRIEZE = { top: TEX_H * 0.245, bottom: TEX_H * 0.755 };

/* ------------------------------------------------------------ the two maps */

const albedo = document.createElement('canvas');
albedo.width = TEX_W; albedo.height = TEX_H;
const aCtx = albedo.getContext('2d');

const height = document.createElement('canvas');
height.width = TEX_W; height.height = TEX_H;
const hCtx = height.getContext('2d');

function seeded(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function paintStone() {
  const r = seeded(11);
  aCtx.fillStyle = '#8d8577';
  aCtx.fillRect(0, 0, TEX_W, TEX_H);
  const img = aCtx.getImageData(0, 0, TEX_W, TEX_H), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * 30;
    d[i] += n; d[i + 1] += n * 0.95; d[i + 2] += n * 0.86;
  }
  aCtx.putImageData(img, 0, 0);
  for (let k = 0; k < 15000; k++) {
    const x = r() * TEX_W, y = r() * TEX_H, rr = r() * 2.6 + 0.3;
    aCtx.fillStyle = 'rgba(0,0,0,' + (0.04 + r() * 0.13) + ')';
    aCtx.beginPath(); aCtx.arc(x, y, rr, 0, 6.283); aCtx.fill();
  }

  hCtx.fillStyle = '#000';
  hCtx.fillRect(0, 0, TEX_W, TEX_H);

  // courses of masonry: the joints are real height, so the raking light finds them
  const courseH = TEX_H / 12;
  for (let i = 0; i <= 12; i++) {
    const y = Math.round(i * courseH);
    aCtx.fillStyle = 'rgba(26,22,16,.55)';
    aCtx.fillRect(0, y - 2, TEX_W, 5);
    aCtx.fillStyle = 'rgba(232,220,196,.22)';
    aCtx.fillRect(0, y + 3, TEX_W, 2);
  }
  for (let i = 0; i < 12; i++) {
    const y = i * courseH;
    const offset = (i % 2) * 190;
    for (let x = offset; x < TEX_W; x += 380) {
      aCtx.fillStyle = 'rgba(26,22,16,.42)';
      aCtx.fillRect(x - 1, y, 3, courseH);
    }
  }

  // the frieze sits in its own recessed register
  const top = Math.round(FRIEZE.top), bot = Math.round(FRIEZE.bottom);
  aCtx.fillStyle = 'rgba(20,17,12,.06)';
  aCtx.fillRect(0, top, TEX_W, bot - top);
  aCtx.fillStyle = 'rgba(24,20,14,.8)';
  aCtx.fillRect(0, top - 6, TEX_W, 8);
  aCtx.fillRect(0, bot - 2, TEX_W, 8);
  aCtx.fillStyle = 'rgba(236,224,200,.34)';
  aCtx.fillRect(0, top + 2, TEX_W, 3);
  aCtx.fillRect(0, bot + 6, TEX_W, 3);
  hCtx.fillStyle = '#151515';
  hCtx.fillRect(0, top - 6, TEX_W, 8);
  hCtx.fillRect(0, bot - 2, TEX_W, 8);
}
paintStone();

/* ---------------------------------------------------------------- the motifs */

// Each motif is drawn twice: once as a recessed panel in the height map, once
// as the raised form inside it. The albedo gets the same shapes, slightly warmer.
function panel(cx, cy, w, h) {
  hCtx.save();
  hCtx.fillStyle = 'rgba(0,0,0,.45)';
  hCtx.beginPath();
  hCtx.roundRect(cx - w / 2, cy - h / 2, w, h, 8);
  hCtx.fill();
  hCtx.restore();

  aCtx.save();
  aCtx.fillStyle = 'rgba(24,20,14,.18)';
  aCtx.beginPath();
  aCtx.roundRect(cx - w / 2, cy - h / 2, w, h, 8);
  aCtx.fill();
  aCtx.restore();
}

// the height map gets the form; the albedo gets the chisel marks a carver would
// leave: a shadow under the form, the lit face, and a bright edge above it.
function relief(draw) {
  hCtx.save();
  hCtx.fillStyle = '#f2f2f2';
  hCtx.strokeStyle = '#f2f2f2';
  hCtx.lineCap = 'round';
  hCtx.lineJoin = 'round';
  draw(hCtx);
  hCtx.restore();

  const passes = [
    { dx: 3.2, dy: 3.2, fill: 'rgba(8,6,4,.72)' },
    { dx: 1.1, dy: 1.1, fill: 'rgba(30,24,16,.55)' },
    { dx: 0, dy: 0, fill: 'rgba(214,201,174,.92)' },
    { dx: -1.6, dy: -1.6, fill: 'rgba(255,249,231,.55)' },
  ];
  for (const p of passes) {
    aCtx.save();
    aCtx.translate(p.dx, p.dy);
    aCtx.fillStyle = p.fill;
    aCtx.strokeStyle = p.fill;
    aCtx.lineCap = 'round';
    aCtx.lineJoin = 'round';
    draw(aCtx);
    aCtx.restore();
  }
}

const MOTIFS = [
  // lotus bud
  (cx, cy, s) => relief((g) => {
    g.beginPath();
    g.moveTo(cx, cy - s * 0.9);
    g.bezierCurveTo(cx + s * 0.62, cy - s * 0.3, cx + s * 0.42, cy + s * 0.55, cx, cy + s * 0.85);
    g.bezierCurveTo(cx - s * 0.42, cy + s * 0.55, cx - s * 0.62, cy - s * 0.3, cx, cy - s * 0.9);
    g.fill();
    g.lineWidth = s * 0.09;
    g.beginPath(); g.moveTo(cx, cy - s * 0.55); g.lineTo(cx, cy + s * 0.6); g.stroke();
  }),
  // papyrus umbel
  (cx, cy, s) => relief((g) => {
    g.lineWidth = s * 0.1;
    g.beginPath(); g.moveTo(cx, cy + s * 0.9); g.lineTo(cx, cy - s * 0.25); g.stroke();
    for (let i = -4; i <= 4; i++) {
      g.lineWidth = s * 0.075;
      g.beginPath();
      g.moveTo(cx, cy - s * 0.18);
      g.lineTo(cx + i * s * 0.17, cy - s * (0.85 - Math.abs(i) * 0.07));
      g.stroke();
    }
  }),
  // water
  (cx, cy, s) => relief((g) => {
    for (let row = -1; row <= 1; row++) {
      g.lineWidth = s * 0.11;
      g.beginPath();
      for (let i = 0; i <= 24; i++) {
        const x = cx - s * 0.9 + (i / 24) * s * 1.8;
        const y = cy + row * s * 0.45 + Math.sin((i / 24) * Math.PI * 4) * s * 0.12;
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
    }
  }),
  // sun with rays
  (cx, cy, s) => relief((g) => {
    g.beginPath(); g.arc(cx, cy, s * 0.34, 0, 6.283); g.fill();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.lineWidth = s * 0.08;
      g.beginPath();
      g.moveTo(cx + Math.cos(a) * s * 0.5, cy + Math.sin(a) * s * 0.5);
      g.lineTo(cx + Math.cos(a) * s * 0.82, cy + Math.sin(a) * s * 0.82);
      g.stroke();
    }
  }),
  // reed / ankh-like column
  (cx, cy, s) => relief((g) => {
    g.lineWidth = s * 0.11;
    g.beginPath(); g.moveTo(cx, cy - s * 0.9); g.lineTo(cx, cy + s * 0.9); g.stroke();
    g.beginPath(); g.ellipse(cx, cy - s * 0.42, s * 0.26, s * 0.2, 0, 0, 6.283); g.stroke();
    g.beginPath(); g.moveTo(cx - s * 0.34, cy - s * 0.02); g.lineTo(cx + s * 0.34, cy - s * 0.02); g.stroke();
  }),
  // zigzag water
  (cx, cy, s) => relief((g) => {
    g.lineWidth = s * 0.12;
    for (let row = -1; row <= 1; row += 2) {
      g.beginPath();
      for (let i = 0; i <= 6; i++) {
        const x = cx - s * 0.8 + (i / 6) * s * 1.6;
        const y = cy + row * s * 0.3 + (i % 2 ? -s * 0.22 : s * 0.22);
        i ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
    }
  }),
];

const carved = new Array(COLS).fill(-1);
let count = 0;
// columns whose carved panel is fully inside the frame: a motif is either whole
// on screen or not there at all, never sliced by the edge of the window.
let safeMin = 0, safeMax = COLS - 1;

function slotCentre(col) {
  const slotW = TEX_W / COLS;
  const fh = FRIEZE.bottom - FRIEZE.top;
  return { x: slotW * (col + 0.5), y: (FRIEZE.top + FRIEZE.bottom) / 2, w: slotW * 0.96, h: fh * 0.84 };
}

function carve(col, motif) {
  if (col < safeMin || col > safeMax || carved[col] >= 0) return false;
  const s = slotCentre(col);
  const m = motif === undefined ? Math.floor(Math.random() * MOTIFS.length) : motif;
  panel(s.x, s.y, s.w, s.h);
  MOTIFS[m](s.x, s.y, Math.min(s.w, s.h) * 0.50);
  carved[col] = m;
  count++;
  $('n').textContent = count;
  texA.needsUpdate = true;
  texH.needsUpdate = true;
  flash(s.x, s.y);
  return true;
}

/* ------------------------------------------------------------------- scene */

const canvasEl = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas: canvasEl, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a121d);
const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);

const texA = new THREE.CanvasTexture(albedo);
texA.colorSpace = THREE.SRGBColorSpace;
texA.anisotropy = 8;
const texH = new THREE.CanvasTexture(height);
texH.anisotropy = 8;

// the wall the band is cut into
const wallMat = new THREE.MeshStandardMaterial({ color: 0x3a3833, roughness: 1, metalness: 0 });
const wall = new THREE.Mesh(new THREE.PlaneGeometry(60, 24), wallMat);
wall.position.set(0, 0, -0.06);
scene.add(wall);

// the carved band
const bandMat = new THREE.MeshStandardMaterial({
  map: texA, bumpMap: texH, bumpScale: 1.6,
  roughness: 0.94, metalness: 0.02,
});
const band = new THREE.Mesh(new THREE.PlaneGeometry(BAND_W, BAND_H), bandMat);
scene.add(band);

// a low raking light from the left: relief only reads when the light is almost flat
const rake = new THREE.DirectionalLight(0xffe6c0, 5.6);
rake.position.set(-17, 1.15, 2.0);
scene.add(rake);
const rim = new THREE.DirectionalLight(0x86a4d0, 1.15);
rim.position.set(11, -0.6, 3.0);
scene.add(rim);
scene.add(new THREE.AmbientLight(0x2b3550, 0.50));

// a flash where the chisel bites
function glowSprite(inner, outer, size) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, inner); grd.addColorStop(0.45, outer); grd.addColorStop(1, 'rgba(255,220,160,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(size);
  return s;
}
const chip = glowSprite('rgba(255,244,214,.95)', 'rgba(255,206,130,.35)', 1.5);
chip.material.opacity = 0;
scene.add(chip);
let chipLife = 0;

function flash(x, y) {
  chip.position.set((x / TEX_W - 0.5) * BAND_W, (0.5 - y / TEX_H) * BAND_H, 0.12);
  chipLife = 1;
}

/* ------------------------------------------------------------------ picking */

const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let dragging = false;

function columnAt(ev) {
  const r = canvasEl.getBoundingClientRect();
  pointer.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
  ray.setFromCamera(pointer, camera);
  const hit = ray.intersectObject(band, false)[0];
  if (!hit) return -1;
  const u = (hit.point.x + BAND_W / 2) / BAND_W;
  return clamp(Math.floor(u * COLS), 0, COLS - 1);
}

canvasEl.addEventListener('pointerdown', (e) => {
  dragging = true;
  canvasEl.setPointerCapture(e.pointerId);
  const c = columnAt(e);
  if (c >= 0) carve(c);
});
canvasEl.addEventListener('pointermove', (e) => {
  if (!dragging) return;
  const c = columnAt(e);
  if (c >= 0) carve(c);
});
const stop = () => { dragging = false; };
canvasEl.addEventListener('pointerup', stop);
canvasEl.addEventListener('pointercancel', stop);

/* ------------------------------------------------------------------- buttons */

$('b-row').addEventListener('click', () => {
  const free = [];
  for (let i = 0; i < COLS; i++) if (carved[i] < 0) free.push(i);
  if (!free.length) return;
  const pick = free.sort(() => Math.random() - 0.5).slice(0, Math.min(8, free.length)).sort((a, b) => a - b);
  pick.forEach((c, i) => setTimeout(() => carve(c), i * 110));
});

$('b-clear').addEventListener('click', () => {
  carved.fill(-1); count = 0; $('n').textContent = '0';
  paintStone();
  texA.needsUpdate = true; texH.needsUpdate = true;
});

$('b-keep').addEventListener('click', () => {
  const W = TEX_W, H = TEX_H;
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const g = out.getContext('2d');
  g.drawImage(albedo, 0, 0);

  // shade the relief from the height map: light from the upper left, low
  const hd = hCtx.getImageData(0, 0, W, H).data;
  const img = g.getImageData(0, 0, W, H);
  const d = img.data;
  const at = (x, y) => hd[((clamp(y, 0, H - 1) * W) + clamp(x, 0, W - 1)) * 4] / 255;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = at(x + 2, y) - at(x - 2, y);
      const dy = at(x, y + 2) - at(x, y - 2);
      const shade = clamp(0.92 + (-dx * 0.85 - dy * 0.85), 0.42, 1.45);
      const i = (y * W + x) * 4;
      d[i] = clamp(d[i] * shade, 0, 255);
      d[i + 1] = clamp(d[i + 1] * shade, 0, 255);
      d[i + 2] = clamp(d[i + 2] * shade * 0.98, 0, 255);
    }
  }
  g.putImageData(img, 0, 0);
  out.toBlob((blob) => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'nilowave-frieze.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }, 'image/png');
});

/* -------------------------------------------------------------------- render */

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const portrait = camera.aspect < 1;
  camera.fov = portrait ? 52 : 40;
  camera.updateProjectionMatrix();
  const tanH = Math.tan((camera.fov / 2) * Math.PI / 180);
  // desktop: the wall spans the viewport by width. phone: by height, so the stone
  // reaches both edges of the screen and the frieze is large enough to carve.
  const wantH = portrait ? BAND_H * 1.02 : (BAND_W * 1.02) / camera.aspect;
  const dist = (wantH / 2) / tanH;
  camera.position.set(0, 0, dist);
  camera.lookAt(0, 0, 0);
  band.scale.setScalar(1);
  band.position.y = 0;

  // which slots are wholly in view, with a margin of bare stone at the edges.
  // measured by projecting the slot's own corners, so it is exact on any screen.
  const slotW = BAND_W / COLS;
  const reach = slotW * 0.48 + 0.22;
  const probe = new THREE.Vector3();
  let lo = COLS, hi = -1;
  for (let i = 0; i < COLS; i++) {
    const cx = -BAND_W / 2 + slotW * (i + 0.5);
    let inside = true;
    for (const [dx, dy] of [[-reach, -reach], [reach, -reach], [-reach, reach], [reach, reach]]) {
      probe.set(cx + dx, dy, 0).project(camera);
      if (Math.abs(probe.x) > 0.9 || Math.abs(probe.y) > 0.98) { inside = false; break; }
    }
    if (inside) { lo = Math.min(lo, i); hi = Math.max(hi, i); }
  }
  if (hi >= lo) { safeMin = lo; safeMax = hi; }
}
window.addEventListener('resize', resize);

let t0 = performance.now();
function frame(now) {
  const dt = Math.min((now - t0) / 1000, 0.05);
  t0 = now;
  if (chipLife > 0) {
    chipLife = Math.max(0, chipLife - dt * 3.2);
    chip.material.opacity = chipLife;
    chip.scale.setScalar(1.2 + (1 - chipLife) * 1.4);
  }
  // a slow breathing of the raking light, so the relief keeps moving
  rake.intensity = 5.4 + Math.sin(now / 2600) * 0.5;
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

resize();

// start with a few motifs already cut, so the wall is never empty on arrival
(function seed() {
  const cols = [];
  const span = Math.max(1, safeMax - safeMin + 1);
  const step = Math.max(1, Math.round(span / 7));
  for (let c = safeMin; c <= safeMax; c += step) cols.push(c);
  cols.forEach((c, i) => carve(c, [0, 2, 1, 3, 4, 5, 2][i % 7]));
})();

requestAnimationFrame(frame);
