/* Warakeet v3 — three.js scroll scene.
   The engraved plates are generated art (image tool), matted to alpha and cut into
   head/wing/tail layers so the parrot can move as parts at real depths.
   No WebGL / reduced motion -> body gets .no3d and the static plates show instead. */
(function () {
  var root = document.body;
  var canvas = document.getElementById('wk3d');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var THREE_ = window.THREE;
  var gl = null;
  try { gl = canvas.getContext('webgl2') || canvas.getContext('webgl'); } catch (e) { gl = null; }
  if (!THREE_ || !gl || reduce) { root.classList.add('no3d'); return; }

  var ART = 'art/';
  var dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 2);
  var renderer = new THREE_.WebGLRenderer({ canvas: canvas, context: gl, antialias: window.innerWidth > 700, alpha: true });
  renderer.setPixelRatio(dpr);
  var scene = new THREE_.Scene();
  var camera = new THREE_.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 6);

  var loader = new THREE_.TextureLoader();
  function tex(f) {
    var t = loader.load(ART + f);
    t.colorSpace = THREE_.SRGBColorSpace;
    t.minFilter = THREE_.LinearFilter;
    t.generateMipmaps = true;
    return t;
  }

  // --- paper bed: a large cream plane a little behind the art
  var paper = new THREE_.Mesh(
    new THREE_.PlaneGeometry(40, 30),
    new THREE_.MeshBasicMaterial({ color: 0xf6efdd })
  );
  paper.position.z = -3;
  scene.add(paper);

  // --- parrot: four layers of the same plate at different depths
  var P = 900 / 1200; // plate aspect
  var H = 3.1, W = H * P;
  var layers = {};
  [['body', 0], ['tail', 0.05], ['wing', 0.10], ['head', 0.16]].forEach(function (spec) {
    var m = new THREE_.Mesh(
      new THREE_.PlaneGeometry(W, H),
      new THREE_.MeshBasicMaterial({ map: tex('perched-' + spec[0] + '.webp'), transparent: true, depthWrite: false })
    );
    m.position.set(0, 0, spec[1]);
    m.userData.baseZ = spec[1];
    layers[spec[0]] = m;
    scene.add(m);
  });
  // pivots so the parts rotate around their own joints
  layers.head.geometry.translate(0, -H * 0.30, 0);   // neck
  layers.head.position.y = H * 0.30;
  layers.wing.geometry.translate(0, H * 0.16, 0);    // shoulder
  layers.wing.position.y = -H * 0.16;
  layers.tail.geometry.translate(0, H * 0.34, 0);    // rump
  layers.tail.position.y = -H * 0.34;

  // --- product plates in depth
  var plates = [];
  ['ramadan-journal', 'ramadan-print', 'kids-book', 'kids-print'].forEach(function (n, i) {
    var g = new THREE_.PlaneGeometry(2.5, 2.5 * 928 / 1238);
    var m = new THREE_.Mesh(g, new THREE_.MeshBasicMaterial({ map: tex('wk-plate-' + n + '.webp'), transparent: true, depthWrite: false }));
    m.userData.i = i;
    m.position.set((i - 1.5) * 1.15, -0.2 + (i % 2) * 0.25, -2 - i * 1.6);
    m.rotation.y = (i - 1.5) * -0.16;
    plates.push(m);
    scene.add(m);
  });

  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w < 700 ? 56 : 42;
    camera.updateProjectionMatrix();
  }
  resize();
  addEventListener('resize', resize);

  var target = 0, cur = 0, last = 0, vel = 0;
  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }
  addEventListener('scroll', function () { target = progress(); }, { passive: true });
  target = cur = progress();

  var clock = new THREE_.Clock();
  function frame() {
    var t = clock.getElapsedTime();
    cur += (target - cur) * 0.08;
    vel = cur - last; last = cur;

    // camera dolly + gentle sway
    camera.position.z = 6 - cur * 4.2;
    camera.position.x = Math.sin(cur * Math.PI * 1.2) * 0.55 + vel * 6;
    camera.position.y = -cur * 0.35 + Math.cos(t * 0.5) * 0.02;
    camera.lookAt(0, -cur * 0.4, -1.5);

    // parrot parts: breathing + scroll velocity + idle
    var v = Math.max(-1, Math.min(1, vel * 26));
    layers.body.scale.y = 1 + Math.sin(t * 0.9) * 0.006;
    layers.head.rotation.y = v * 0.10 + Math.sin(t * 0.45) * 0.035;
    layers.head.rotation.z = Math.sin(t * 0.7) * 0.012;
    layers.wing.rotation.z = -v * 0.06 + Math.sin(t * 0.6) * 0.018;
    layers.wing.rotation.y = v * 0.05;
    layers.tail.rotation.z = v * 0.04 + Math.sin(t * 0.55 + 1) * 0.014;

    // whole parrot drifts and turns a little as you scroll
    var g = cur;
    layers.body.position.x = layers.head.position.x = layers.wing.position.x = layers.tail.position.x =
      Math.sin(g * Math.PI * 0.9) * 0.9;
    layers.body.position.y = -0.05 + g * 1.1;
    layers.head.position.y = layers.body.position.y + H * 0.30;
    layers.wing.position.y = layers.body.position.y - H * 0.16;
    layers.tail.position.y = layers.body.position.y - H * 0.34;
    layers.body.rotation.y = layers.head.rotation.y * 0.5;
    layers.body.position.z = 0; layers.tail.position.z = 0.05; layers.wing.position.z = 0.10; layers.head.position.z = 0.16;

    plates.forEach(function (m) {
      var i = m.userData.i;
      var near = Math.max(0, Math.min(1, (g * 4 - i) / 1.2));
      m.position.z = -2 - i * 1.6 + near * 0.9;
      m.position.y = -0.2 + (i % 2) * 0.25 + Math.sin(t * 0.6 + i) * 0.03 - g * 0.6;
      m.rotation.y = (i - 1.5) * -0.16 + Math.sin(t * 0.4 + i) * 0.02;
    });

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  root.classList.add('has3d');
})();
