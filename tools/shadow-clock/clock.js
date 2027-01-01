// The Shadow Clock — Nilowave preview
// An obelisk on a stone court. The sun is placed from its real position for the
// chosen place and moment, so the shadow on the dial is the shadow that sun casts.
// Nothing here is a picture of a shadow.

import * as THREE from './vendor/three/three.module.js';

const RAD = Math.PI / 180;
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ------------------------------------------------------------------ the sun */

// Solar position (NOAA low-precision solar equations). Returns altitude and
// azimuth in degrees; azimuth is measured from true north, turning clockwise.
function sunPosition(dateUTC, lat, lon) {
  const jd = dateUTC.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545) / 36525;
  const L0 = (280.46646 + T * (36000.76983 + T * 0.0003032)) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const Mr = M * RAD;
  const C = Math.sin(Mr) * (1.914602 - T * (0.004817 + 0.000014 * T))
          + Math.sin(2 * Mr) * (0.019993 - 0.000101 * T)
          + Math.sin(3 * Mr) * 0.000289;
  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const lambda = (trueLong - 0.00569 - 0.00478 * Math.sin(omega * RAD)) * RAD;
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = (eps0 + 0.00256 * Math.cos(omega * RAD)) * RAD;

  const decl = Math.asin(Math.sin(eps) * Math.sin(lambda));
  const y = Math.tan(eps / 2) ** 2;
  const eqTime = 4 / RAD * (
      y * Math.sin(2 * L0 * RAD)
    - 2 * e * Math.sin(Mr)
    + 4 * e * y * Math.sin(Mr) * Math.cos(2 * L0 * RAD)
    - 0.5 * y * y * Math.sin(4 * L0 * RAD)
    - 1.25 * e * e * Math.sin(2 * Mr));

  const utcMin = dateUTC.getUTCHours() * 60 + dateUTC.getUTCMinutes() + dateUTC.getUTCSeconds() / 60;
  const tst = (utcMin + eqTime + 4 * lon) % 1440;
  const ha = (tst / 4 - 180) * RAD;

  // local east / north / up components of the sun direction
  const latR = lat * RAD;
  const east = -Math.cos(decl) * Math.sin(ha);
  const north = Math.sin(decl) * Math.cos(latR) - Math.cos(decl) * Math.cos(ha) * Math.sin(latR);
  const up = Math.sin(decl) * Math.sin(latR) + Math.cos(decl) * Math.cos(ha) * Math.cos(latR);
  const len = Math.hypot(east, north, up);

  return {
    alt: Math.asin(up / len) / RAD,
    az: (Math.atan2(east, north) / RAD + 360) % 360,
    decl: decl / RAD,
  };
}

// Wall-clock time in a zone, turned into a real instant.
function tzOffsetMinutes(tz, date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz, hour12: false,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(date).reduce((a, p) => (a[p.type] = p.value, a), {});
  const asUTC = Date.UTC(+parts.year, +parts.month - 1, +parts.day,
                         +parts.hour % 24, +parts.minute, +parts.second);
  return (asUTC - date.getTime()) / 60000;
}
function zonedInstant(year, month, day, minutes, tz) {
  const hh = Math.floor(minutes / 60), mm = Math.round(minutes % 60);
  let ms = Date.UTC(year, month, day, hh, mm, 0);
  for (let i = 0; i < 2; i++) ms = Date.UTC(year, month, day, hh, mm, 0) - tzOffsetMinutes(tz, new Date(ms)) * 60000;
  return new Date(ms);
}

/* --------------------------------------------------------------- the place */

const CAIRO = { lat: 30.0444, lon: 31.2357, tz: 'Africa/Cairo', name: 'Cairo, Egypt' };
const state = {
  place: CAIRO,
  year: 0,
  dayOfYear: 0,
  minutes: 720,
  live: true,
};

function todayIn(tz) {
  const p = new Intl.DateTimeFormat('en-CA', {
    timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date()).reduce((a, x) => (a[x.type] = x.value, a), {});
  return { y: +p.year, m: +p.month - 1, d: +p.day, minutes: (+p.hour % 24) * 60 + +p.minute };
}
function dayOfYearOf(y, m, d) {
  return Math.round((Date.UTC(y, m, d) - Date.UTC(y, 0, 1)) / 86400000);
}
function dateOfDayIndex(y, doy) {
  const dt = new Date(Date.UTC(y, 0, 1) + doy * 86400000);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth(), d: dt.getUTCDate() };
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
// a number with a degree sign inside Arabic text needs its own direction run
const num = (v) => IS_AR ? '<bdi dir="ltr">' + v + '</bdi>' : v;

/* ---------------------------------------------------- procedural materials */

function seeded(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function stoneTexture(size, base, contrast, seed) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, size, size);
  const img = g.getImageData(0, 0, size, size), d = img.data, r = seeded(seed);
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * contrast;
    d[i] += n; d[i + 1] += n * 0.93; d[i + 2] += n * 0.82;
  }
  g.putImageData(img, 0, 0);
  // pits and flecks
  for (let k = 0; k < size * 1.6; k++) {
    const x = r() * size, yy = r() * size, rr = r() * 2.2 + 0.25;
    g.fillStyle = 'rgba(0,0,0,' + (0.05 + r() * 0.16) + ')';
    g.beginPath(); g.arc(x, yy, rr, 0, 6.283); g.fill();
  }
  for (let k = 0; k < size * 0.35; k++) {
    const x = r() * size, yy = r() * size, rr = r() * 1.6 + 0.2;
    g.fillStyle = 'rgba(255,238,206,' + (0.03 + r() * 0.1) + ')';
    g.beginPath(); g.arc(x, yy, rr, 0, 6.283); g.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// The dial: twelve Egyptian hours of daylight, drawn from today's sunrise to
// today's sunset. Each line is where the shadow falls at that hour.
function dialTexture(azRise, azSet) {
  const S = 2048, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  const cx = S / 2, cy = S / 2;
  const R = S / 2;                 // canvas edge = 8.6 world units
  const at = (a, r) => [cx + r * Math.sin(a * RAD), cy - r * Math.cos(a * RAD)];

  let span = ((azSet - azRise + 540) % 360) - 180;   // signed daylight span

  // the ring the hours are cut into
  g.strokeStyle = 'rgba(201,162,75,.34)';
  g.lineWidth = 3;
  g.beginPath(); g.arc(cx, cy, R * 0.965, 0, 6.283); g.stroke();
  g.strokeStyle = 'rgba(201,162,75,.16)';
  g.lineWidth = 2;
  g.beginPath(); g.arc(cx, cy, R * 0.845, 0, 6.283); g.stroke();

  for (let k = 0; k <= 12; k++) {
    const sunAz = azRise + span * (k / 12);
    const shadowAz = (sunAz + 180 + 360) % 360;
    const major = k === 0 || k === 12;
    const [x1, y1] = at(shadowAz, R * 0.115);
    const [x2, y2] = at(shadowAz, R * 0.965);
    g.strokeStyle = 'rgba(24,20,14,.55)';
    g.lineWidth = major ? 16 : 12;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();
    g.strokeStyle = major ? 'rgba(232,200,120,.95)' : 'rgba(201,162,75,.75)';
    g.lineWidth = major ? 9 : 6;
    g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke();

    // a small inlaid lozenge at the outer end of every line
    const [mx, my] = at(shadowAz, R * 0.99);
    g.save(); g.translate(mx, my); g.rotate(shadowAz * RAD);
    g.fillStyle = major ? 'rgba(224,189,104,.9)' : 'rgba(201,162,75,.5)';
    g.fillRect(-7, -7, 14, 14);
    g.restore();

    if (k < 12) {
      const mid = azRise + span * ((k + 0.5) / 12) + 180;
      const [tx, ty] = at((mid + 360) % 360, R * 0.895);
      g.save();
      g.translate(tx, ty);
      g.shadowColor = 'rgba(8,7,5,.92)';
      g.shadowBlur = 20;
      g.fillStyle = 'rgba(243,235,217,.96)';
      g.font = '700 78px Inter, system-ui, sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(String(k + 1), 0, 0);
      g.restore();
    }
  }

  // north mark
  const [nx, ny] = at(0, R * 0.60);
  g.fillStyle = 'rgba(224,189,104,.8)';
  g.font = '700 58px Inter, system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('N', nx, ny);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/* --------------------------------------------------------------- the scene */

const canvas = $('gl');

// The static plate: a 2D drawing of the same court, for a browser that cannot make a WebGL
// context. Nobody with WebGL ever sees it; the page stops being a dead rectangle without it.
function drawStaticPlate(el) {
  const ctx = el.getContext('2d');
  if (!ctx) return;
  const w = el.clientWidth || window.innerWidth;
  const h = el.clientHeight || window.innerHeight;
  el.width = w; el.height = h;
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#101a30'); sky.addColorStop(0.62, '#22334c'); sky.addColorStop(1, '#6b5a3a');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
  const sun = ctx.createRadialGradient(w * 0.72, h * 0.26, 4, w * 0.72, h * 0.26, Math.max(w, h) * 0.32);
  sun.addColorStop(0, 'rgba(232,200,118,.95)'); sun.addColorStop(1, 'rgba(232,200,118,0)');
  ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#2a2418';
  ctx.fillRect(w * 0.30, h * 0.30, w * 0.045, h * 0.46);
  ctx.fillStyle = '#0d1626';
  ctx.fillRect(0, h * 0.76, w, h * 0.24);
  ctx.strokeStyle = 'rgba(201,162,75,.35)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(w * 0.345, h * 0.76); ctx.lineTo(w * 0.80, h * 0.90); ctx.stroke();
}
// A browser without WebGL (old phone, disabled hardware acceleration, headless) throws here,
// and an uncaught throw takes the rest of this module with it: the clock, the reveals and the
// interactions all die. Fall back to the page's static plate instead of breaking the page.
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (err) {
  console.warn('shadow-clock: no WebGL context, showing the static plate', err);
  document.documentElement.classList.add('no-webgl');
  const plate = document.getElementById('static-plate');
  if (plate) plate.hidden = false;
  canvas.hidden = true;
  window.__shadowClockNoGL = true;
}
if (renderer) {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
}

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x2b3a4e, 0.019);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 400);

// --- sky dome: navy above, warm at the horizon, gold where the sun is
const skyUniforms = {
  uSun: { value: new THREE.Vector3(0, 1, 0) },
  uDay: { value: 1 },
  uWarm: { value: 0.4 },
};
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(160, 40, 24),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyUniforms,
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vP; uniform vec3 uSun; uniform float uDay; uniform float uWarm;
      void main(){
        vec3 d = normalize(vP);
        float h = clamp(d.y, -0.2, 1.0);
        vec3 night = mix(vec3(0.016,0.031,0.055), vec3(0.043,0.075,0.125), smoothstep(-0.15,0.5,h));
        vec3 day   = mix(vec3(0.294,0.353,0.416), vec3(0.078,0.145,0.243), smoothstep(0.0,0.62,h));
        vec3 col = mix(night, day, uDay);
        float sd = max(dot(d, normalize(uSun)), 0.0);
        col += vec3(0.85,0.55,0.22) * pow(sd, 6.0) * uWarm * 0.55;
        col += vec3(1.0,0.82,0.52) * pow(sd, 220.0) * 1.4;
        gl_FragColor = vec4(col, 1.0);
      }`,
  })
);
scene.add(sky);

// --- environment for the gold: the sky itself, prefiltered, nothing loaded
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.add(new THREE.Mesh(
  new THREE.SphereGeometry(50, 24, 16),
  new THREE.MeshBasicMaterial({ color: 0x16243a, side: THREE.BackSide })
));
const envTop = new THREE.Mesh(
  new THREE.SphereGeometry(48, 16, 8, 0, 6.283, 0, 0.9),
  new THREE.MeshBasicMaterial({ color: 0xc9a24b, side: THREE.BackSide })
);
envScene.add(envTop);
scene.environment = pmrem.fromScene(envScene, 0.04, 0.1, 120).texture;
scene.environmentIntensity = 0.55;

// --- the court
const groundTex = stoneTexture(1024, '#5d574c', 34, 7);
groundTex.repeat.set(10, 10);
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(120, 120),
  new THREE.MeshStandardMaterial({ map: groundTex, color: 0xb9b1a0, roughness: 0.94, metalness: 0 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const courtTex = stoneTexture(1024, '#6d675b', 18, 21);
courtTex.repeat.set(3, 3);
const court = new THREE.Mesh(
  new THREE.CircleGeometry(8.6, 96),
  new THREE.MeshStandardMaterial({ map: courtTex, color: 0xd8d0be, roughness: 0.88, metalness: 0 })
);
court.rotation.x = -Math.PI / 2;
court.position.y = 0.006;
court.receiveShadow = true;
scene.add(court);

// the dial face
const dialMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.95, depthWrite: false });
const dial = new THREE.Mesh(new THREE.CircleGeometry(8.6, 96), dialMat);
dial.rotation.x = -Math.PI / 2;
dial.position.y = 0.014;
dial.receiveShadow = false;
scene.add(dial);

// incised bands, cut into the stone the way an obelisk is cut
function reliefTexture(w, h, bands) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, w, h);
  const step = h / bands;
  for (let i = 0; i <= bands; i++) {
    const y = Math.round(i * step);
    g.fillStyle = 'rgba(20,18,14,.85)';
    g.fillRect(0, y - 1, w, 3);
    g.fillStyle = 'rgba(240,236,226,.5)';
    g.fillRect(0, y + 2, w, 2);
  }
  // the vertical arris at each corner of the shaft
  for (let i = 0; i < 4; i++) {
    const x = Math.round((i / 4) * w);
    g.fillStyle = 'rgba(20,18,14,.8)';
    g.fillRect(x - 1, 0, 3, h);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// --- the obelisk
const stoneMat = new THREE.MeshStandardMaterial({
  map: stoneTexture(1024, '#8a8477', 24, 5),
  color: 0xd9d1c0, roughness: 0.78, metalness: 0.03, flatShading: true,
  // the face turned away from the sun gets no direct light at all; a little
  // self-light keeps it reading as dark stone instead of a black hole
  emissive: 0x2a251d, emissiveIntensity: 0.6,
});
stoneMat.map.repeat.set(1, 2.6);
const shaftMat = stoneMat.clone();
shaftMat.bumpMap = reliefTexture(512, 1024, 14);
shaftMat.bumpScale = 0.07;
shaftMat.flatShading = true;
const goldMat = new THREE.MeshStandardMaterial({ color: 0xc9a24b, metalness: 1, roughness: 0.22 });

const obelisk = new THREE.Group();
const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.42, 2.1), stoneMat);
plinth.position.y = 0.21;
plinth.castShadow = plinth.receiveShadow = true;
obelisk.add(plinth);

const SHAFT_H = 6.3;
const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.66, SHAFT_H, 4, 1), shaftMat);
shaft.rotation.y = Math.PI / 4;
shaft.position.y = 0.42 + SHAFT_H / 2;
shaft.castShadow = shaft.receiveShadow = true;
obelisk.add(shaft);

const capH = 0.62;
const cap = new THREE.Mesh(new THREE.ConeGeometry(0.44, capH, 4), goldMat);
cap.rotation.y = Math.PI / 4;
cap.position.y = 0.42 + SHAFT_H + capH / 2;
cap.castShadow = true;
obelisk.add(cap);
scene.add(obelisk);

const TIP_H = 0.42 + SHAFT_H + capH;

// a low stela off to one side: scale, and a second shadow to read the light by
const stela = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.9, 0.42), stoneMat);
stela.position.set(-6.4, 0.95, 1.1);
stela.rotation.y = 0.35;
stela.castShadow = stela.receiveShadow = true;
scene.add(stela);
const stelaBase = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.28, 0.85), stoneMat);
stelaBase.position.set(-6.4, 0.14, 1.1);
stelaBase.rotation.y = 0.35;
stelaBase.castShadow = stelaBase.receiveShadow = true;
scene.add(stelaBase);

// --- the sun
const sunLight = new THREE.DirectionalLight(0xffe9c4, 3.35);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.left = -26;
sunLight.shadow.camera.right = 26;
sunLight.shadow.camera.top = 26;
sunLight.shadow.camera.bottom = -26;
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 130;
sunLight.shadow.camera.updateProjectionMatrix();
sunLight.shadow.bias = -0.0006;
sunLight.shadow.normalBias = 0.03;
scene.add(sunLight);
scene.add(sunLight.target);

const hemi = new THREE.HemisphereLight(0x7f97bb, 0x4a4234, 0.5);
scene.add(hemi);
const fill = new THREE.DirectionalLight(0x9fb6d8, 0.22);
fill.position.set(9, 6, -8);
scene.add(fill);

function glowSprite(inner, outer, size) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, inner);
  grd.addColorStop(0.35, outer);
  grd.addColorStop(1, 'rgba(255,200,120,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({
    map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
  }));
  spr.scale.setScalar(size);
  return spr;
}
const sunGlow = glowSprite('rgba(255,252,240,1)', 'rgba(255,214,140,.55)', 16);
scene.add(sunGlow);
const sunCore = glowSprite('rgba(255,255,255,1)', 'rgba(255,238,190,.9)', 4.4);
scene.add(sunCore);
const moonGlow = glowSprite('rgba(238,246,255,.95)', 'rgba(160,190,235,.4)', 9);
moonGlow.material.opacity = 0;
scene.add(moonGlow);

// --- stars
const starGeo = new THREE.BufferGeometry();
{
  const N = 900, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2;
    const rr = Math.sqrt(1 - u * u);
    const R = 150;
    pos[i * 3] = Math.cos(th) * rr * R;
    pos[i * 3 + 1] = Math.abs(u) * R;
    pos[i * 3 + 2] = Math.sin(th) * rr * R;
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
}
const starMat = new THREE.PointsMaterial({ color: 0xdfe7f5, size: 0.7, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false });
const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

// --- the mark that rides the shadow tip
const tipMark = new THREE.Mesh(
  new THREE.SphereGeometry(0.085, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0xffe1a3 })
);
tipMark.position.y = 0.05;
scene.add(tipMark);
const tipGlow = glowSprite('rgba(255,235,190,.95)', 'rgba(201,162,75,.35)', 1.5);
tipGlow.position.y = 0.1;
scene.add(tipGlow);

/* ------------------------------------------------------------------- camera */

const cam = { az: -0.38, el: 0, azT: -0.38, elT: 0, drag: false, lastX: 0, lastY: 0, idle: 0 };
let fitK = 1, fitShift = 0, fitShiftX = 0;
function placeCamera() {
  const portrait = camera.aspect < 1;
  // portrait: the header copy sits above and the panel below, so the obelisk is
  // framed to the space between them (see fitPortrait) instead of running behind
  // the last line of the paragraph.
  const dist = portrait ? 21.7 * fitK : 18.6;
  const baseEl = portrait ? 0.56 : 0.42;
  const el = baseEl + cam.el;
  const x = Math.sin(cam.az) * Math.cos(el) * dist;
  const z = Math.cos(cam.az) * Math.cos(el) * dist;
  const y = Math.sin(el) * dist + 0.4;
  camera.position.set(x, y, z);
  // desktop: the readout sits bottom-right, so the court is framed a little to
  // the left of centre and the twelfth numeral is not hidden behind the panel
  const look = portrait ? new THREE.Vector3(fitShiftX, 3.05 + fitShift, 0) : new THREE.Vector3(0.95, 3.2, 0);
  camera.lookAt(look);
}

// Portrait only: fit the obelisk into the band between the header copy and the
// panel, so the tip never sits behind the paragraph and the plinth never sits
// under the controls, whatever the phone's height.
function fitPortrait() {
  if (camera.aspect >= 1) { fitK = 1; fitShift = 0; fitShiftX = 0; return; }
  const head = document.querySelector('.head p') || document.querySelector('.head');
  const dock = document.querySelector('.panel') || document.querySelector('.dock');
  if (!head || !dock) return;
  const bandTop = head.getBoundingClientRect().bottom + 10;
  const bandBottom = dock.getBoundingClientRect().top - 10;
  const band = (bandBottom - bandTop) * 0.70;   // leave room for the cast shadow
  if (band < 120) return;
  const box = new THREE.Box3().setFromObject(obelisk);
  const c = box.getCenter(new THREE.Vector3());
  const tip = new THREE.Vector3(c.x, box.max.y, c.z);
  const foot = new THREE.Vector3(c.x, box.min.y, c.z);
  const h = window.innerHeight, w = window.innerWidth;
  fitK = 1; fitShift = 0; fitShiftX = 0;
  const worldPerPx = () => (2 * 21.7 * fitK * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / h;
  const margin = 20;   // the numerals are drawn at the dial edge: keep their glyphs whole
  for (let pass = 0; pass < 4; pass++) {
    // 1. the obelisk fills the band between the copy and the readout
    for (let i = 0; i < 6; i++) {
      placeCamera();
      camera.updateMatrixWorld();
      const a = tip.clone().project(camera), b = foot.clone().project(camera);
      const px = Math.abs(a.y - b.y) * 0.5 * h;
      if (Math.abs(px - band) < 2) break;
      fitK *= px / band;
    }
    // 2. the whole dial inside the frame, and centred: a numeral cut by the edge
    // reads as a bug, so the camera pulls back and slides until all twelve clear
    if (numeralPts.length === 12) {
      for (let i = 0; i < 10; i++) {
        placeCamera();
        camera.updateMatrixWorld();
        let minPx = Infinity, maxPx = -Infinity;
        for (const p of numeralPts) {
          const x = (p.clone().project(camera).x * 0.5 + 0.5) * w;
          if (x < minPx) minPx = x;
          if (x > maxPx) maxPx = x;
        }
        const room = w - 2 * margin;
        if (maxPx - minPx > room + 0.5) { fitK *= (maxPx - minPx) / room; continue; }
        const dx = (minPx - margin) - (w - margin - maxPx);   // >0: the dial sits too far right
        if (Math.abs(dx) < 1) break;
        fitShiftX += dx * 0.5 * worldPerPx();
      }
    }
    // 3. centre the obelisk vertically in the band
    for (let i = 0; i < 6; i++) {
      placeCamera();
      camera.updateMatrixWorld();
      const a = tip.clone().project(camera), b = foot.clone().project(camera);
      const midPx = (1 - (a.y + b.y) / 2) * 0.5 * h;
      const wantMid = (bandTop + bandBottom) / 2;
      if (Math.abs(midPx - wantMid) < 2) break;
      fitShift -= (midPx - wantMid) * worldPerPx();
    }
  }
  placeCamera();
}
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  if (renderer) renderer.setSize(w, h, false);
  // a phone screen is small and dim next to a desktop: lift the exposure there so
  // the lit stone and the shadow it casts stay two different values.
  if (renderer) renderer.toneMappingExposure = (w / h < 1) ? 1.34 : 1.12;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  fitPortrait();
  placeCamera();
}
window.addEventListener('resize', resize);

canvas.addEventListener('pointerdown', (e) => {
  cam.drag = true; cam.lastX = e.clientX; cam.lastY = e.clientY; cam.idle = 0;
  canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (!cam.drag) return;
  cam.azT = clamp(cam.azT - (e.clientX - cam.lastX) * 0.004, -0.75, 0.75);
  cam.elT = clamp(cam.elT + (e.clientY - cam.lastY) * 0.0016, -0.10, 0.42);
  cam.lastX = e.clientX; cam.lastY = e.clientY; cam.idle = 0;
});
const endDrag = () => { cam.drag = false; };
canvas.addEventListener('pointerup', endDrag);
canvas.addEventListener('pointercancel', endDrag);

/* -------------------------------------------------------------------- state */

function currentInstant() {
  const d = dateOfDayIndex(state.year, state.dayOfYear);
  return zonedInstant(d.y, d.m, d.d, state.minutes, state.place.tz);
}

function dayBounds(instant) {
  // sunrise and sunset for the selected day, by scanning the minutes of the day
  const d = dateOfDayIndex(state.year, state.dayOfYear);
  let rise = null, set = null, prevAlt = null;
  for (let m = 0; m <= 1440; m += 2) {
    const t = zonedInstant(d.y, d.m, d.d, m, state.place.tz);
    const alt = sunPosition(t, state.place.lat, state.place.lon).alt;
    if (prevAlt !== null) {
      if (prevAlt < -0.833 && alt >= -0.833 && rise === null) rise = m;
      if (prevAlt > -0.833 && alt <= -0.833 && set === null) set = m;
    }
    prevAlt = alt;
  }
  return { rise, set };
}

// where each numeral sits on the court, in world units, so the portrait camera
// can frame the whole dial instead of cropping the first hours off the edge
const DIAL_R = 8.6;
let numeralPts = [];
function numeralAnchors(azRise, azSet) {
  const span = ((azSet - azRise + 540) % 360) - 180;
  const r = DIAL_R * 0.895;
  const out = [];
  for (let k = 0; k < 12; k++) {
    const mid = azRise + span * ((k + 0.5) / 12) + 180;
    const a = (((mid % 360) + 360) % 360) * RAD;
    out.push(new THREE.Vector3(r * Math.sin(a), 0.02, -r * Math.cos(a)));
  }
  return out;
}

let dialKey = '';
let boundsKey = '', boundsCache = null;
function getBounds() {
  const key = state.year + ':' + state.dayOfYear + ':' + state.place.lat.toFixed(3) + ':' + state.place.lon.toFixed(3) + ':' + state.place.tz;
  if (key !== boundsKey) {
    boundsKey = key;
    boundsCache = dayBounds(null);
  }
  return boundsCache;
}
function rebuildDial(bounds) {
  if (bounds.rise === null || bounds.set === null) return;
  const d = dateOfDayIndex(state.year, state.dayOfYear);
  const azRise = sunPosition(zonedInstant(d.y, d.m, d.d, bounds.rise, state.place.tz), state.place.lat, state.place.lon).az;
  const azSet = sunPosition(zonedInstant(d.y, d.m, d.d, bounds.set, state.place.tz), state.place.lat, state.place.lon).az;
  const key = azRise.toFixed(2) + '|' + azSet.toFixed(2);
  if (key === dialKey) return;
  dialKey = key;
  if (dialMat.map) dialMat.map.dispose();
  dialMat.map = dialTexture(azRise, azSet);
  dialMat.needsUpdate = true;
  numeralPts = numeralAnchors(azRise, azSet);
  if (typeof fitPortrait === 'function') fitPortrait();
}

/* ------------------------------------------------------------------ readout */

const LANG = (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
const IS_AR = LANG === 'ar';
const ORD = IS_AR
  ? ['الأولى', 'التانية', 'التالتة', 'الرابعة', 'الخامسة', 'السادسة', 'السابعة', 'التامنة', 'التاسعة', 'العاشرة', 'الحدية عشر', 'التانية عشر']
  : ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth', 'eleventh', 'twelfth'];
let lastRead = 0;

function readout(instant, sun, bounds) {
  const localMin = state.minutes;
  const hh = Math.floor(localMin / 60), mm = Math.floor(localMin % 60);
  const d = dateOfDayIndex(state.year, state.dayOfYear);
  $('r-place').textContent = IS_AR && state.place.name === 'Cairo, Egypt' ? 'القاهرة، مصر' : state.place.name;
  const clock = String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  $('r-time').innerHTML = IS_AR
    ? d.d + ' ' + MONTHS_AR[d.m] + ' · <bdi dir="ltr">' + clock + '</bdi>'
    : clock + ' · ' + d.d + ' ' + MONTHS[d.m];

  if (sun.alt > -0.833) {
    $('r-sun').innerHTML = IS_AR
      ? num(sun.alt.toFixed(0) + '°') + ' فوق الأفق · ' + num(sun.az.toFixed(0) + '°') + ' من الشمال'
      : sun.alt.toFixed(0) + '° up · ' + sun.az.toFixed(0) + '° around';
    const ratio = 1 / Math.tan(Math.max(sun.alt, 0.6) * RAD);
    $('r-shadow').textContent = ratio.toFixed(1) + (IS_AR ? '× المسلة' : '× the obelisk');
    $('r-sun').title = ratio.toFixed(1) + (IS_AR ? '× المسلة' : '× the obelisk');
  } else {
    $('r-sun').textContent = IS_AR ? 'تحت الأفق' : 'below the horizon';
    $('r-shadow').textContent = IS_AR ? 'مفيش — البلاط مظلم' : 'none — the court is dark';
  }

  if (bounds.rise === null || bounds.set === null) {
    $('r-hour').textContent = IS_AR ? 'مفيش نهار النهاردة' : 'no daylight today';
    return;
  }
  const daylight = bounds.set - bounds.rise;
  const eh = daylight / 12;
  if (localMin >= bounds.rise && localMin < bounds.set) {
    const k = clamp(Math.floor((localMin - bounds.rise) / eh), 0, 11);
    const light = Math.round(daylight);
    $('r-hour').innerHTML = IS_AR
      ? '<em>الساعة ' + ORD[k] + '</em> من النهار · ' + Math.floor(light / 60) + 'س ' + String(light % 60).padStart(2, '0') + 'د من الضوء'
      : '<em>' + ORD[k] + '</em> hour of the day · ' + Math.floor(light / 60) + 'h ' + String(light % 60).padStart(2, '0') + 'm of light';
  } else {
    const night = 1440 - daylight;
    const nh = night / 12;
    const since = localMin >= bounds.set ? localMin - bounds.set : localMin + 1440 - bounds.set;
    const k = clamp(Math.floor(since / nh), 0, 11);
    $('r-hour').innerHTML = IS_AR ? '<em>الساعة ' + ORD[k] + '</em> من الليل' : '<em>' + ORD[k] + '</em> hour of the night';
  }
}

/* ------------------------------------------------------------------- render */

const sunDir = new THREE.Vector3();
const tmp = new THREE.Vector3();
let last = performance.now();

function frame(now) {
  const dt = Math.min((now - last) / 1000, 0.05);
  last = now;

  if (state.live) {
    const t = todayIn(state.place.tz);
    state.minutes = t.minutes + (now % 60000) / 60000;
    $('s-time').value = Math.floor(state.minutes);
  }

  const instant = currentInstant();
  const sun = sunPosition(instant, state.place.lat, state.place.lon);
  const bounds = getBounds();
  rebuildDial(bounds);

  // sun direction in world space: +x east, +y up, +z south
  const altR = sun.alt * RAD, azR = sun.az * RAD;
  sunDir.set(Math.sin(azR) * Math.cos(altR), Math.sin(altR), -Math.cos(azR) * Math.cos(altR)).normalize();

  const day = clamp((sun.alt + 4) / 12, 0, 1);
  const warm = clamp(1 - Math.abs(sun.alt) / 22, 0.08, 1);

  skyUniforms.uSun.value.copy(sunDir);
  skyUniforms.uDay.value = day;
  skyUniforms.uWarm.value = warm;

  const R = 90;
  sunGlow.position.copy(sunDir).multiplyScalar(R);
  sunCore.position.copy(sunDir).multiplyScalar(R);
  const vis = sun.alt > -3 ? 1 : 0;
  sunGlow.material.opacity = vis * clamp((sun.alt + 3) / 6, 0, 1);
  sunCore.material.opacity = vis * clamp((sun.alt + 3) / 6, 0, 1);
  sunGlow.scale.setScalar(20 + 26 * (1 - clamp(sun.alt / 40, 0, 1)));
  sunCore.scale.setScalar(4.6);

  if (sun.alt > -0.833) {
    sunLight.position.copy(sunDir).multiplyScalar(40);
    sunLight.target.position.set(0, 0, 0);
    sunLight.intensity = 2.2 + 3.4 * clamp(sun.alt / 45, 0, 1);
    const c = new THREE.Color();
    c.setRGB(1, 0.78 + 0.18 * clamp(sun.alt / 40, 0, 1), 0.55 + 0.35 * clamp(sun.alt / 40, 0, 1));
    sunLight.color.copy(c);
    moonGlow.material.opacity = 0;
  } else {
    // the moon: the sun's mirror, so the court is never pitch black
    sunLight.position.copy(sunDir).multiplyScalar(-40);
    sunLight.target.position.set(0, 0, 0);
    sunLight.intensity = 0.85;
    sunLight.color.setHex(0x9db6e0);
    moonGlow.position.copy(sunDir).multiplyScalar(-R);
    moonGlow.material.opacity = 0.55 * clamp((-sun.alt - 1) / 8, 0, 1);
  }
  hemi.intensity = 0.28 + 0.42 * day;
  hemi.color.setHex(0x8fa6c8).lerp(new THREE.Color(0x2a3d5c), 1 - day);
  starMat.opacity = clamp(1 - day * 1.6, 0, 1) * 0.9;
  scene.environmentIntensity = 0.35 + 0.30 * day;

  // the mark at the shadow's tip
  const lit = sun.alt > 1.2;
  tipMark.visible = tipGlow.visible = lit;
  if (lit) {
    const L = TIP_H / Math.tan(sun.alt * RAD);
    tmp.set(-sunDir.x, 0, -sunDir.z).normalize().multiplyScalar(L);
    tipMark.position.set(tmp.x, 0.05, tmp.z);
    tipGlow.position.set(tmp.x, 0.12, tmp.z);
    tipGlow.scale.setScalar(1.2 + 0.2 * Math.sin(now / 600));
  }
  dialMat.opacity = 0.35 + 0.6 * clamp((sun.alt + 6) / 12, 0.05, 1);

  $('night').classList.toggle('on', sun.alt < -1.2);

  // camera ease + idle drift
  cam.idle += dt;
  if (!cam.drag && cam.idle > 4 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cam.azT = -0.38 + Math.sin((now / 1000) * 0.055) * 0.11;
  }
  cam.az += (cam.azT - cam.az) * Math.min(1, dt * 4);
  cam.el += (cam.elT - cam.el) * Math.min(1, dt * 4);
  placeCamera();

  if (now - lastRead > 180) { readout(instant, sun, bounds); lastRead = now; }

  if (renderer) renderer.render(scene, camera);
  if (location.search.includes('diag') && !window.__diag) {
    window.__diag = 1;
    const sc = sunLight.shadow.camera;
    document.title = JSON.stringify({
      shadowEnabled: renderer ? renderer.shadowMap.enabled : false,
      cast: sunLight.castShadow,
      intensity: +sunLight.intensity.toFixed(2),
      lightPos: sunLight.position.toArray().map(v => +v.toFixed(1)),
      frustum: [sc.left, sc.right, sc.top, sc.bottom, sc.near, sc.far],
      mapSize: sunLight.shadow.mapSize.toArray(),
      mapAllocated: !!sunLight.shadow.map,
      groundRecv: ground.receiveShadow, obeliskCast: shaft.castShadow,
      sunAlt: +sun.alt.toFixed(1), sunAz: +sun.az.toFixed(1),
      camPos: camera.position.toArray().map(v => +v.toFixed(1)),
      dialOpacity: +dialMat.opacity.toFixed(2),
    });
  }
  requestAnimationFrame(frame);
}

/* -------------------------------------------------------------------- input */

function setNow() {
  const t = todayIn(state.place.tz);
  state.year = t.y;
  state.dayOfYear = dayOfYearOf(t.y, t.m, t.d);
  state.minutes = t.minutes;
  $('s-date').value = state.dayOfYear;
  $('s-time').value = Math.floor(t.minutes);
  state.live = true;
  markOnly('b-now');
}

function markOnly(id) {
  document.querySelectorAll('.btns button').forEach((b) => b.classList.toggle('on', b.id === id));
}

function setPreset(which) {
  const b = getBounds();
  if (b.rise === null || b.set === null) return;
  state.live = false;
  state.minutes = which === 'rise' ? b.rise + 22 : which === 'set' ? b.set - 22 : Math.round((b.rise + b.set) / 2);
  $('s-time').value = Math.floor(state.minutes);
  markOnly(which === 'rise' ? 'b-rise' : which === 'set' ? 'b-set' : 'b-noon');
}

$('s-time').addEventListener('input', (e) => {
  state.live = false;
  markOnly('');
  state.minutes = +e.target.value;
});
$('s-date').addEventListener('input', (e) => {
  state.dayOfYear = +e.target.value;
  dialKey = '';
});
$('b-now').addEventListener('click', setNow);
$('b-rise').addEventListener('click', () => setPreset('rise'));
$('b-noon').addEventListener('click', () => setPreset('noon'));
$('b-set').addEventListener('click', () => setPreset('set'));
$('b-geo').addEventListener('click', () => {
  if (!navigator.geolocation) return;
  const btn = $('b-geo');
  btn.textContent = 'Locating…';
  navigator.geolocation.getCurrentPosition((pos) => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || CAIRO.tz;
    state.place = {
      lat: pos.coords.latitude,
      lon: pos.coords.longitude,
      tz,
      name: 'Your location · ' + pos.coords.latitude.toFixed(1) + '°, ' + pos.coords.longitude.toFixed(1) + '°',
    };
    btn.textContent = 'My location';
    btn.classList.add('on');
    dialKey = '';
    setNow();
  }, () => {
    btn.textContent = 'My location';
    btn.classList.remove('on');
  }, { timeout: 8000, maximumAge: 600000 });
});

/* --------------------------------------------------------------------- boot */

state.year = todayIn(CAIRO.tz).y;
setNow();

// a link can carry a moment: ?t=13:20&d=170&lat=..&lon=..
const q = new URLSearchParams(location.search);
if (q.has('lat') && q.has('lon')) {
  state.place = {
    lat: parseFloat(q.get('lat')), lon: parseFloat(q.get('lon')),
    tz: q.get('tz') || Intl.DateTimeFormat().resolvedOptions().timeZone || CAIRO.tz,
    name: q.get('place') || 'Pinned place',
  };
  dialKey = '';
}
if (q.has('d')) { state.dayOfYear = clamp(parseInt(q.get('d'), 10) || 0, 0, 364); $('s-date').value = state.dayOfYear; dialKey = ''; }
if (q.has('t')) {
  const bits = (q.get('t') || '12:00').split(':').map(Number);
  state.minutes = clamp((bits[0] || 0) * 60 + (bits[1] || 0), 0, 1439);
  state.live = false;
  $('s-time').value = Math.floor(state.minutes);
  markOnly('');
}

if (q.has('noshadow')) sunLight.castShadow = false;
if (q.has('top')) {
  camera.position.set(0.01, 34, 0.02);
  camera.lookAt(0, 0, 0);
  placeCamera = function () {};
}
if (q.has('flat')) {
  ground.material.map = null; ground.material.color.setHex(0xffffff); ground.material.needsUpdate = true;
  court.material.map = null; court.material.color.setHex(0xffffff); court.material.needsUpdate = true;
}
resize();
if (renderer) {
  requestAnimationFrame(frame);
} else {
  // no WebGL: draw the plate once, keep the readouts that the page already fills
  drawStaticPlate(canvas);
  window.addEventListener('resize', () => drawStaticPlate(canvas), { passive: true });
}
