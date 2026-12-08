/* Warakeet v3 - three.js scroll scene.
   Art: engraved plates made with an image tool, matted to alpha, parrot cut into
   head/wing/tail layers that pivot at neck/shoulder/rump.
   Fallback: no WebGL or reduced motion -> body.no3d shows static art. */
(function () {
  var body = document.body;
  var canvas = document.getElementById('wk3d');
  var anchor = document.getElementById('art-anchor');
  var copy = document.getElementById('hero-copy');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = window.THREE;
  var gl = null;
  try { gl = canvas.getContext('webgl2') || canvas.getContext('webgl'); } catch (e) { gl = null; }
  if (!T || !gl || reduce) { body.classList.add('no3d'); return; }

  var narrow = function () { return window.innerWidth <= 900; };
  var renderer = new T.WebGLRenderer({ canvas: canvas, context: gl, antialias: !narrow(), alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow() ? 1.5 : 2));
  var scene = new T.Scene();
  var camera = new T.PerspectiveCamera(narrow() ? 52 : 42, 1, 0.1, 120);
  camera.position.set(0, 0, 6);

  var loader = new T.TextureLoader();
  function tex(f) {
    var t = loader.load('art/' + f);
    t.colorSpace = T.SRGBColorSpace;
    t.minFilter = T.LinearFilter;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }

  var paper = new T.Mesh(new T.PlaneGeometry(60, 40), new T.MeshBasicMaterial({ color: 0xf6efdd }));
  paper.position.z = -6;
  scene.add(paper);

  var AR = 900 / 1200;
  var layers = {}, order = [['body', 0], ['tail', 0.05], ['wing', 0.10], ['head', 0.16]];
  var pivot = { head: 0.30, wing: -0.16, tail: -0.34 };
  order.forEach(function (s) {
    var m = new T.Mesh(new T.PlaneGeometry(1, 1 / AR),
      new T.MeshBasicMaterial({ map: tex('perched-' + s[0] + '.webp'), transparent: true, depthWrite: false }));
    m.userData.z = s[1];
    m.position.z = s[1];
    if (pivot[s[0]]) { m.geometry.translate(0, -pivot[s[0]], 0); m.position.y = pivot[s[0]]; }
    layers[s[0]] = m;
    scene.add(m);
  });

  var plates = [];
  ['ramadan-journal', 'ramadan-print', 'kids-book', 'kids-print'].forEach(function (n, i) {
    var m = new T.Mesh(new T.PlaneGeometry(1, 928 / 1238),
      new T.MeshBasicMaterial({ map: tex('wk-plate-' + n + '.webp'), transparent: true, depthWrite: false }));
    m.userData.i = i;
    m.position.set((i - 1.5) * 1.6, -2.8, -4 - i * 1.4);
    m.rotation.y = (i - 1.5) * -0.18;
    plates.push(m);
    scene.add(m);
  });

  var baseX = 0, baseY = 0, scale = 1;
  function resize() {
    var w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = narrow() ? 52 : 42;
    camera.updateProjectionMatrix();
    placeHero();
  }

  /* Put the parrot exactly inside the art column: unproject the anchor box to the
     z=0 plane, then size it to the anchor height. */
  function placeHero() {
    camera.position.set(0, 0, 6);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    var r = anchor.getBoundingClientRect();
    if (!r.width || !r.height) return;
    var mid = new T.Vector3(
      (r.left + r.width / 2) / window.innerWidth * 2 - 1,
      -((r.top + r.height / 2) / window.innerHeight * 2 - 1), 0.5);
    mid.unproject(camera);
    var dir = mid.sub(camera.position).normalize();
    var dist = -camera.position.z / dir.z;
    var p = camera.position.clone().add(dir.multiplyScalar(dist));
    var worldH = 2 * Math.tan(camera.fov * Math.PI / 360) * dist * (r.height / window.innerHeight);
    baseX = p.x; baseY = p.y;
    scale = worldH * (narrow() ? 0.92 : 0.86);
    applyBase();
    guard();
  }

  function applyBase() {
    order.forEach(function (s) {
      var m = layers[s[0]];
      m.scale.set(scale * AR, scale, 1);
      m.position.x = baseX;
      m.position.y = baseY + (pivot[s[0]] || 0) * scale;
    });
  }

  function screenRect(obj) {
    var box = new T.Box3().setFromObject(obj);
    var min = box.min, max = box.max, xs = [], ys = [];
    [[min.x, min.y], [max.x, min.y], [min.x, max.y], [max.x, max.y]].forEach(function (c) {
      var v = new T.Vector3(c[0], c[1], box.max.z).project(camera);
      xs.push((v.x + 1) / 2 * window.innerWidth);
      ys.push((-v.y + 1) / 2 * window.innerHeight);
    });
    return { left: Math.min.apply(null, xs), right: Math.max.apply(null, xs), top: Math.min.apply(null, ys), bottom: Math.max.apply(null, ys) };
  }

  /* Computed guard, not eyeballed: the art may never cross the text block. */
  function guard() {
    if (!copy) return;
    var c = copy.getBoundingClientRect(), pad = 10;
    for (var i = 0; i < 10; i++) {
      var a = screenRect(layers.body);
      var hit = !(a.right < c.left - pad || a.left > c.right + pad || a.bottom < c.top - pad || a.top > c.bottom + pad);
      if (!hit) break;
      if (narrow()) {
        scale *= 0.94; applyBase();
        baseY -= 0.02 * scale; applyBase();
      } else {
        var away = (a.left + a.right) / 2 < (c.left + c.right) / 2 ? -1 : 1;
        baseX += away * 0.14; applyBase();
      }
    }
  }

  var target = 0, cur = 0, last = 0, vel = 0;
  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  }
  addEventListener('scroll', function () { target = progress(); }, { passive: true });
  target = cur = progress();

  var clock = new T.Clock(), heroDone = false;
  function frame() {
    var t = clock.getElapsedTime();
    cur += (target - cur) * 0.08;
    vel = cur - last; last = cur;
    var v = Math.max(-1, Math.min(1, vel * 26));

    if (cur < 0.02 && !heroDone) { placeHero(); heroDone = true; }
    if (cur > 0.05) heroDone = false;

    camera.position.set(Math.sin(cur * Math.PI * 1.1) * 0.5, -cur * 0.9, 6 - cur * 3.0);
    camera.lookAt(0, -cur * 0.3, 0);

    layers.body.scale.y = scale * (1 + Math.sin(t * 0.9) * 0.006);
    layers.head.rotation.y = v * 0.10 + Math.sin(t * 0.45) * 0.035;
    layers.head.rotation.z = Math.sin(t * 0.7) * 0.012;
    layers.wing.rotation.z = -v * 0.06 + Math.sin(t * 0.6) * 0.018;
    layers.wing.rotation.y = v * 0.05;
    layers.tail.rotation.z = v * 0.04 + Math.sin(t * 0.55 + 1) * 0.014;
    order.forEach(function (s) {
      var m = layers[s[0]];
      m.position.x = baseX + Math.sin(cur * Math.PI * 0.9) * 0.7;
      m.position.y = baseY + (pivot[s[0]] || 0) * scale + cur * 1.6;
      m.position.z = m.userData.z;
    });

    var plateIn = Math.max(0, Math.min(1, (cur - 0.10) * 5));
    plates.forEach(function (m) {
      var i = m.userData.i;
      m.material.opacity = plateIn;
      m.visible = plateIn > 0.01;
      m.position.y = -1.0 + Math.sin(t * 0.6 + i) * 0.04 + (1 - plateIn) * -1.8;
      m.rotation.y = (i - 1.5) * -0.18 + Math.sin(t * 0.4 + i) * 0.02;
    });

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  resize();
  addEventListener('resize', resize);
  requestAnimationFrame(frame);
  body.classList.add('has3d');
})();
