// The Sistrum — Nilowave preview
// A bronze instrument you can play. The voice is synthesised live: filtered noise
// for the strike, five inharmonic partials for the metal, and a convolution room
// built from noise, so the page downloads no audio at all.

import * as THREE from './vendor/three/three.module.js';

const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------- sound */

let ctx = null, master = null, room = null, noiseBuf = null, muted = false;

function buildAudio() {
  if (ctx) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();

  master = ctx.createGain();
  master.gain.value = 0.9;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 4;
  comp.attack.value = 0.003; comp.release.value = 0.22;
  master.connect(comp).connect(ctx.destination);

  // the room: a decaying noise tail, convolved. A temple is a long stone space.
  const secs = 3.2, rate = ctx.sampleRate, len = Math.floor(rate * secs);
  const ir = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6) * (1 - Math.exp(-i / (rate * 0.008)));
    }
  }
  room = ctx.createConvolver();
  room.buffer = ir;
  const roomGain = ctx.createGain();
  roomGain.gain.value = 0.42;
  room.connect(roomGain).connect(master);

  // one second of noise, reused for every strike
  const nlen = Math.floor(rate * 1.2);
  noiseBuf = ctx.createBuffer(1, nlen, rate);
  const nd = noiseBuf.getChannelData(0);
  for (let i = 0; i < nlen; i++) nd[i] = Math.random() * 2 - 1;
}

// a bronze bar: noise transient + five partials in a bell-like spread
function strike(freq, gain = 1) {
  if (!ctx || muted) return;
  if (ctx.state === 'suspended') ctx.resume();
  const t = ctx.currentTime + 0.001;

  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  src.playbackRate.value = 0.9 + Math.random() * 0.25;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = freq * 2.4;
  bp.Q.value = 2.2;
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0, t);
  ng.gain.linearRampToValueAtTime(0.32 * gain, t + 0.004);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
  src.connect(bp).connect(ng);
  ng.connect(master);
  ng.connect(room);
  src.start(t);
  src.stop(t + 0.6);

  const partials = [1, 2.74, 5.41, 8.93, 13.34];
  partials.forEach((mult, i) => {
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.value = freq * mult * (1 + (Math.random() - 0.5) * 0.006);
    const g = ctx.createGain();
    const peak = 0.34 * gain / (1 + i * 1.15);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + (1.9 / (1 + i * 0.9)));
    o.connect(g);
    g.connect(master);
    g.connect(room);
    o.start(t);
    o.stop(t + 2.2);
  });
}

/* ------------------------------------------------------------------- scene */

const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);

// the room the metal reflects: warm above, dark below, a hot band at the horizon
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
const envSphere = new THREE.Mesh(
  new THREE.SphereGeometry(10, 32, 24),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `varying vec3 vP;
      void main(){
        vec3 d = normalize(vP);
        float h = clamp(d.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 low  = vec3(0.05,0.05,0.07);
        vec3 mid  = vec3(0.42,0.31,0.14);
        vec3 high = vec3(0.92,0.86,0.72);
        vec3 c = mix(low, mid, smoothstep(0.05,0.5,h));
        c = mix(c, high, smoothstep(0.5,0.95,h));
        gl_FragColor = vec4(c,1.0);
      }`,
  })
);
envScene.add(envSphere);
scene.environment = pmrem.fromScene(envScene, 0.02, 0.1, 40).texture;
scene.environmentIntensity = 1.15;

const bronze = new THREE.MeshStandardMaterial({ color: 0xb07a2e, metalness: 1, roughness: 0.31 });
const bronzeBright = new THREE.MeshStandardMaterial({ color: 0xd0a04a, metalness: 1, roughness: 0.22 });

const instr = new THREE.Group();
instr.scale.setScalar(0.86);
instr.position.y = 0.34;
scene.add(instr);

// handle
const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.115, 2.15, 24, 1), bronze);
handle.position.y = 1.05;
instr.add(handle);
const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.1, 24), bronzeBright);
collar.position.y = 2.12;
instr.add(collar);
const knob = new THREE.Mesh(new THREE.SphereGeometry(0.105, 20, 16), bronzeBright);
knob.position.y = -0.03;
instr.add(knob);

// the hoop: a horseshoe of bronze, closing at the top
const pts = [
  new THREE.Vector3(0, 2.16, 0),
  new THREE.Vector3(-0.42, 2.42, 0),
  new THREE.Vector3(-0.62, 3.05, 0),
  new THREE.Vector3(-0.52, 3.78, 0),
  new THREE.Vector3(-0.22, 4.26, 0),
  new THREE.Vector3(0, 4.36, 0),
  new THREE.Vector3(0.22, 4.26, 0),
  new THREE.Vector3(0.52, 3.78, 0),
  new THREE.Vector3(0.62, 3.05, 0),
  new THREE.Vector3(0.42, 2.42, 0),
  new THREE.Vector3(0, 2.16, 0),
];
const hoopCurve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.35);
const hoop = new THREE.Mesh(new THREE.TubeGeometry(hoopCurve, 140, 0.072, 14, false), bronze);
instr.add(hoop);

// four bars across the hoop, each with its own voice
const BAR_Y = [2.62, 3.08, 3.54, 3.96];
const SCALE = [261.63, 293.66, 349.23, 392.0];   // a warm pentatonic start
const bars = [];
const picks = [];
for (let i = 0; i < 4; i++) {
  const y = BAR_Y[i];
  const halfW = 0.60 - Math.abs(y - 3.2) * 0.22;
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, halfW * 2, 14, 1), bronzeBright);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, y, 0);
  bar.userData = { freq: SCALE[i], index: i, baseY: y, halfW };
  instr.add(bar);
  const hit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, halfW * 2 + 0.1, 8, 1),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hit.rotation.z = Math.PI / 2;
  hit.position.set(0, y, 0);
  hit.userData = bar.userData;
  instr.add(hit);
  bars.push(bar);
  picks.push(hit);
  const capL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), bronzeBright);
  capL.position.set(-halfW, y, 0); instr.add(capL);
  const capR = capL.clone(); capR.position.x = halfW; instr.add(capR);
}

// light
const key = new THREE.DirectionalLight(0xffd9a0, 3.2);
key.position.set(-3.4, 6.2, 4.2);
scene.add(key);
const rim = new THREE.DirectionalLight(0x9dc0ff, 1.9);
rim.position.set(3.6, 2.4, -3.4);
scene.add(rim);
scene.add(new THREE.AmbientLight(0x33405a, 1.2));

// glow behind the hoop
function glowSprite(inner, outer, size) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, inner);
  grd.addColorStop(0.4, outer);
  grd.addColorStop(1, 'rgba(255,200,120,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.scale.setScalar(size);
  return s;
}
const halo = glowSprite('rgba(255,236,200,.55)', 'rgba(201,162,75,.18)', 7);
halo.position.set(0, 3.2, -1.2);
scene.add(halo);

// gold dust thrown off a struck bar
const DUST = 260;
const dustGeo = new THREE.BufferGeometry();
const dustPos = new Float32Array(DUST * 3);
const dustVel = new Float32Array(DUST * 3);
const dustLife = new Float32Array(DUST);
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dustMat = new THREE.PointsMaterial({
  color: 0xffd894, size: 0.055, transparent: true, opacity: 0.95,
  blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true,
});
const dust = new THREE.Points(dustGeo, dustMat);
scene.add(dust);
for (let i = 0; i < DUST; i++) { dustPos[i * 3 + 1] = -50; dustLife[i] = 0; }

function throwDust(bar) {
  let spawned = 0;
  for (let i = 0; i < DUST && spawned < 26; i++) {
    if (dustLife[i] > 0) continue;
    const t = Math.random();
    dustPos[i * 3] = bar.position.x + (t - 0.5) * bar.userData.halfW * 2;
    dustPos[i * 3 + 1] = bar.position.y + (Math.random() - 0.5) * 0.05;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
    dustVel[i * 3] = (Math.random() - 0.5) * 0.55;
    dustVel[i * 3 + 1] = 0.35 + Math.random() * 0.75;
    dustVel[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    dustLife[i] = 1.1 + Math.random() * 0.7;
    spawned++;
  }
  dustGeo.attributes.position.needsUpdate = true;
}

/* ---------------------------------------------------------------- play a bar */

const shake = bars.map(() => 0);
let lastStrike = 0;

function playBar(i, gain = 1) {
  const bar = bars[i];
  if (!bar) return;
  buildAudio();
  strike(bar.userData.freq, gain);
  if (!reduced) shake[i] = 1;
  throwDust(bar);
  halo.material.opacity = 0.9;
}

/* ------------------------------------------------------------------ picking */

const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let lastBar = -1, dragging = false;

function pick(ev) {
  const r = canvas.getBoundingClientRect();
  pointer.x = ((ev.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((ev.clientY - r.top) / r.height) * 2 + 1;
  ray.setFromCamera(pointer, camera);
  const hit = ray.intersectObjects(picks, false)[0];
  return hit ? hit.object.userData.index : -1;
}

function down(ev) {
  dragging = true;
  buildAudio();
  const i = pick(ev);
  if (i >= 0) { playBar(i); lastBar = i; }
}
function move(ev) {
  if (!dragging) return;
  const i = pick(ev);
  if (i >= 0 && i !== lastBar) { playBar(i, 0.85); lastBar = i; }
}
function up() { dragging = false; lastBar = -1; }

canvas.addEventListener('pointerdown', down);
canvas.addEventListener('pointermove', move);
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', up);
canvas.addEventListener('pointerleave', up);

window.addEventListener('keydown', (e) => {
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= 4) { buildAudio(); playBar(n - 1); }
});

/* ------------------------------------------------------------------- the hymn */

const HYMN = [0, 2, 1, 3, 2, 0, 1, 3, 2, 1, 0, 0];
let hymnTimer = null;

$('b-hymn').addEventListener('click', () => {
  buildAudio();
  if (hymnTimer) { clearTimeout(hymnTimer); hymnTimer = null; }
  const btn = $('b-hymn');
  btn.textContent = 'Playing…';
  let k = 0;
  const step = () => {
    if (k >= HYMN.length) {
      btn.textContent = 'Play the hymn';
      hymnTimer = null;
      return;
    }
    playBar(HYMN[k], k % 4 === 0 ? 1 : 0.72);
    k++;
    hymnTimer = setTimeout(step, k % 4 === 0 ? 520 : 300);
  };
  step();
});

$('b-mute').addEventListener('click', () => {
  muted = !muted;
  $('b-mute').textContent = muted ? 'Sound off' : 'Sound on';
  $('b-mute').classList.toggle('primary', !muted);
});

/* -------------------------------------------------------------------- render */

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const portrait = camera.aspect < 1;
  camera.fov = portrait ? 40 : 34;
  camera.updateProjectionMatrix();
  const dist = portrait ? 13.0 : 9.9;
  // on wide screens the dock sits at the bottom edge, so frame the instrument a
  // little higher: the handle ends above the hint line with room to breathe,
  // the way it already does in portrait.
  const lift = portrait ? 0 : 0.6;
  camera.position.set(0, (portrait ? 2.55 : 2.6) - lift, dist);
  camera.lookAt(0, (portrait ? 2.45 : 2.35) - lift, 0);
}
window.addEventListener('resize', resize);

let t0 = performance.now();
function frame(now) {
  const dt = Math.min((now - t0) / 1000, 0.05);
  t0 = now;
  const t = now / 1000;

  // the instrument breathes a little, and a struck bar rings visually
  instr.rotation.y = Math.sin(t * 0.35) * 0.10 + (dragging ? 0 : 0);
  instr.position.y = Math.sin(t * 0.6) * 0.012;

  for (let i = 0; i < bars.length; i++) {
    const bar = bars[i];
    if (shake[i] > 0.001) {
      shake[i] *= Math.pow(0.0025, dt);
      const amp = shake[i] * 0.035;
      bar.position.y = bar.userData.baseY + Math.sin(now / 26 + i) * amp;
      bar.scale.x = 1 + shake[i] * 0.03;
    } else {
      bar.position.y = bar.userData.baseY;
      bar.scale.x = 1;
    }
  }

  halo.material.opacity += (0.28 - halo.material.opacity) * Math.min(1, dt * 2.4);

  // dust
  let alive = false;
  for (let i = 0; i < DUST; i++) {
    if (dustLife[i] <= 0) continue;
    alive = true;
    dustLife[i] -= dt;
    dustPos[i * 3] += dustVel[i * 3] * dt;
    dustPos[i * 3 + 1] += dustVel[i * 3 + 1] * dt;
    dustPos[i * 3 + 2] += dustVel[i * 3 + 2] * dt;
    dustVel[i * 3 + 1] -= 0.55 * dt;
    if (dustLife[i] <= 0) dustPos[i * 3 + 1] = -50;
  }
  if (alive) dustGeo.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

resize();
requestAnimationFrame(frame);

// a first strike as soon as the visitor touches anything, so the page is never silent
window.addEventListener('pointerdown', () => buildAudio(), { once: true });
