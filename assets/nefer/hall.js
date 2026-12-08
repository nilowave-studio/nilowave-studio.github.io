/* Nefer Studio — the hall behind the first screen.
   One lit corridor of a temple: sand floor, niches down both walls, a slit of daylight
   in the ceiling, dust and blown sand in the air, the desert door at the far end. */
(function () {
  'use strict';
  var canvas = document.getElementById('nf-canvas');
  if (!canvas || !window.THREE) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.26;
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;

  var scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x171009, 0.026);

  var camera = new THREE.PerspectiveCamera(52, 1, 0.1, 240);
  var basePos = new THREE.Vector3(-1.55, 1.86, 14.5);
  var baseLook = new THREE.Vector3(-0.4, 1.4, -22);
  camera.position.copy(basePos);
  camera.lookAt(baseLook);

  /* ---------- textures drawn once, on a 2D canvas ---------- */
  function tex(w, h, draw) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    if ('colorSpace' in t) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  function noise(ctx, w, h, n, a) {
    for (var i = 0; i < n; i++) {
      var g = 200 + Math.random() * 55;
      ctx.fillStyle = 'rgba(' + (g | 0) + ',' + ((g * 0.92) | 0) + ',' + ((g * 0.78) | 0) + ',' + (Math.random() * a) + ')';
      ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
  }
  var wallTex = tex(512, 512, function (ctx, w, h) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#7a5f3e'); g.addColorStop(0.55, '#8a6b45'); g.addColorStop(1, '#6d5232');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (var y = 0; y < h; y += 64) {
      ctx.fillStyle = 'rgba(58,42,24,.5)'; ctx.fillRect(0, y, w, 2);
      var off = (y / 64) % 2 ? 0 : 64;
      for (var x = off; x < w; x += 128) { ctx.fillStyle = 'rgba(58,42,24,.32)'; ctx.fillRect(x, y, 2, 64); }
    }
    noise(ctx, w, h, 5200, 0.32);
    for (var i = 0; i < 60; i++) {
      ctx.strokeStyle = 'rgba(48,34,18,' + (0.06 + Math.random() * 0.12) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      var sx = Math.random() * w, sy = Math.random() * h;
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + (Math.random() - 0.5) * 90, sy + Math.random() * 60);
      ctx.stroke();
    }
  });
  var sandTex = tex(512, 512, function (ctx, w, h) {
    ctx.fillStyle = '#9d7d52'; ctx.fillRect(0, 0, w, h);
    for (var y = 0; y < h; y += 7) {
      ctx.strokeStyle = 'rgba(' + (y % 14 ? '120,92,58' : '176,146,104') + ',.30)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (var x = 0; x < w; x += 8) ctx.lineTo(x, y + Math.sin(x * 0.045 + y) * 2.2);
      ctx.stroke();
    }
    noise(ctx, w, h, 6000, 0.3);
  });
  var nicheGlow = tex(128, 256, function (ctx, w, h) {
    var g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#f3d49a'); g.addColorStop(0.35, '#b98c4e');
    g.addColorStop(0.8, '#5a3d1c'); g.addColorStop(1, '#2e1f0d');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < 900; i++) {
      ctx.fillStyle = 'rgba(255,240,210,' + (Math.random() * 0.10) + ')';
      ctx.fillRect(Math.random() * w, Math.random() * h, 1, 1);
    }
  });
  var doorTex = tex(256, 512, function (ctx, w, h) {
    /* the desert outside: sky, sun haze, and two dunes */
    var sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#f6d79a'); sky.addColorStop(0.42, '#eebd74');
    sky.addColorStop(0.58, '#d99a4e'); sky.addColorStop(1, '#8a5a28');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);
    var sun = ctx.createRadialGradient(w * 0.5, h * 0.5, 4, w * 0.5, h * 0.5, h * 0.4);
    sun.addColorStop(0, 'rgba(255,248,225,.95)'); sun.addColorStop(0.35, 'rgba(255,226,170,.35)');
    sun.addColorStop(1, 'rgba(255,220,160,0)');
    ctx.fillStyle = sun; ctx.fillRect(0, 0, w, h);
    function dune(yBase, amp, col, phase) {
      ctx.beginPath(); ctx.moveTo(0, h);
      for (var x = 0; x <= w; x += 4) {
        ctx.lineTo(x, yBase + Math.sin((x / w) * Math.PI * 2 + phase) * amp + Math.sin(x * 0.06 + phase) * amp * 0.35);
      }
      ctx.lineTo(w, h); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    }
    dune(h * 0.72, 16, 'rgba(190,140,80,.75)', 0.6);
    dune(h * 0.82, 12, 'rgba(150,105,55,.9)', 2.2);
  });

  var braziers = [];

  /* ---------- the hall ---------- */
  var HALL_HALF = 5.4, HALL_LEN = 130, WALL_H = 8.2;
  var wallMat = new THREE.MeshStandardMaterial({ map: wallTex, color: 0xffffff, roughness: 0.94, metalness: 0 });
  var sandMat = new THREE.MeshStandardMaterial({ map: sandTex, color: 0xd9c3a0, roughness: 1, metalness: 0 });

  var floor = new THREE.Mesh(new THREE.PlaneGeometry(HALL_HALF * 2 + 1.2, HALL_LEN, 1, 1), sandMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -HALL_LEN / 2 + 24);
  scene.add(floor);

  [-1, 1].forEach(function (s) {
    var wall = new THREE.Mesh(new THREE.PlaneGeometry(HALL_LEN, WALL_H), wallMat);
    wall.rotation.y = s * Math.PI / 2;
    wall.position.set(s * HALL_HALF, WALL_H / 2, -HALL_LEN / 2 + 24);
    scene.add(wall);

    if (s < 0) {
      var ceil = new THREE.Mesh(new THREE.PlaneGeometry(HALL_HALF * 2 + 1.2, HALL_LEN),
        new THREE.MeshStandardMaterial({ color: 0x241a10, roughness: 1 }));
      ceil.rotation.set(Math.PI / 2, 0, 0);
      ceil.position.set(0, WALL_H, -HALL_LEN / 2 + 24);
      scene.add(ceil);
    }
  });

  /* niches: a recess with a lit back, and a column between each pair */
  var nicheInner = new THREE.MeshStandardMaterial({ map: nicheGlow, color: 0x9c8663, roughness: 1, emissive: 0x140d05, emissiveIntensity: 0.35 });
  var tabletMat = new THREE.MeshStandardMaterial({ color: 0xC9A24B, roughness: 0.5, metalness: 0.35, emissive: 0x3a2606, emissiveIntensity: 1.1 });
  var frameMat = new THREE.MeshStandardMaterial({ color: 0x8f7048, roughness: 0.9 });
  var colMat = new THREE.MeshStandardMaterial({ map: wallTex, color: 0xd8c7a6, roughness: 0.88 });

  var niches = [];
  for (var side = -1; side <= 1; side += 2) {
    for (var z = -2; z > -62; z -= 6.5) {
      var g = new THREE.Group();
      var back = new THREE.Mesh(new THREE.PlaneGeometry(1.55, 2.3), nicheInner.clone());
      back.position.set(-side * 0.24, 3.05, 0);
      back.rotation.y = -side * Math.PI / 2;
      g.add(back);
      var rimGeo = new THREE.BoxGeometry(0.14, 2.6, 0.14);
      [-1, 1].forEach(function (k) {
        var jamb = new THREE.Mesh(rimGeo, frameMat);
        jamb.position.set(0, 3.05, k * 0.85);
        g.add(jamb);
      });
      var lintel = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 1.9), frameMat);
      lintel.position.set(0, 4.3, 0);
      g.add(lintel);
      var sill = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 1.9), frameMat);
      sill.position.set(0, 1.78, 0);
      g.add(sill);
      if (z > -30) {
        var tablet = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.7, 1.1), tabletMat);
        tablet.position.set(-side * 0.06, 3.0, 0);
        g.add(tablet);
      }
      g.position.set(side * (HALL_HALF - 0.02), 0, z);
      scene.add(g);
      niches.push({ back: back, side: side, z: z });
    }
    for (var z2 = -5.2; z2 > -62; z2 -= 6.5) {
      var col = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, WALL_H - 0.2, 14, 1), colMat);
      col.position.set(side * (HALL_HALF - 0.95), (WALL_H - 0.2) / 2, z2);
      scene.add(col);
      var cap = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.3, 1.35), frameMat);
      cap.position.set(col.position.x, WALL_H - 0.28, z2);
      scene.add(cap);
    }
  }

  /* the door at the far end: the desert outside */
  var door = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 7),
    new THREE.MeshBasicMaterial({ map: doorTex, fog: false }));
  door.position.set(0, 3.5, -63);
  scene.add(door);

  var poolTex = tex(256, 256, function (ctx, w, h) {
    var g = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,228,180,.6)');
    g.addColorStop(0.45, 'rgba(255,214,150,.2)');
    g.addColorStop(1, 'rgba(255,200,130,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  });
  var poolMat = new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, opacity: 0.9,
    blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  [[-13, 9, 13], [-30, 7, 10], [-47, 5.5, 8]].forEach(function (a) {
    var pool = new THREE.Mesh(new THREE.PlaneGeometry(a[1], a[2]), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.03, a[0]);
    scene.add(pool);
  });
  var hazeMat = new THREE.MeshBasicMaterial({ color: 0xd9a468, transparent: true, opacity: 0.06,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  [-7, -23, -41].forEach(function (z) {
    var haze = new THREE.Mesh(new THREE.PlaneGeometry(10.5, 3), hazeMat);
    haze.position.set(0, 1.1, z);
    scene.add(haze);
  });

  /* ---------- light ---------- */
  scene.add(new THREE.AmbientLight(0x4a3826, 0.9));
  scene.add(new THREE.HemisphereLight(0x2b3a4a, 0x7a5526, 0.75));
  var sun = new THREE.DirectionalLight(0xffe0ac, 1.15);
  sun.position.set(2.5, 14, -30);
  scene.add(sun);
  var doorLight = new THREE.PointLight(0xffcf8a, 3.2, 60, 2);
  doorLight.position.set(0, 3.2, -58);
  scene.add(doorLight);
  var spill = new THREE.DirectionalLight(0xffd9a6, 1.05);
  spill.position.set(0.6, 4.2, -60);
  spill.target.position.set(0, 1.2, 8);
  scene.add(spill); scene.add(spill.target);
  [[-4.2, 3.6, -10], [4.2, 3.6, -22]].forEach(function (w) {
    var wash = new THREE.PointLight(0xffcf9a, 1.5, 16, 2);
    wash.position.set(w[0], w[1], w[2]);
    scene.add(wash);
  });
  var floorLight = new THREE.SpotLight(0xffe3b0, 1.5, 60, 0.7, 0.95, 1.2);
  floorLight.position.set(0, WALL_H - 0.4, -14);
  floorLight.target.position.set(0, 0, -20);
  scene.add(floorLight); scene.add(floorLight.target);
  var brassMat = new THREE.MeshStandardMaterial({ color: 0x6a4a22, roughness: 0.55, metalness: 0.6 });
  var flameMat = new THREE.MeshBasicMaterial({ color: 0xffc07a, transparent: true, opacity: 0.85, fog: false });
  [[-2.3, -9], [2.3, -17], [-2.3, -29]].forEach(function (b, i) {
    var bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.18, 0.34, 12), brassMat);
    bowl.position.set(b[0], 1.05, b[1]);
    scene.add(bowl);
    var flame = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), flameMat);
    flame.position.set(b[0], 1.3, b[1]);
    scene.add(flame);
    var l = new THREE.PointLight(0xff9d4a, 2.1, 11, 2);
    l.position.set(b[0], 1.5, b[1]);
    l.userData.flame = flame; l.userData.seed = i * 2.1;
    scene.add(l);
    braziers.push(l);
  });
  var drift = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 16),
    new THREE.MeshBasicMaterial({ color: 0xd8a468, transparent: true, opacity: 0.10,
      blending: THREE.AdditiveBlending, depthWrite: false, fog: true }));
  drift.rotation.x = -Math.PI / 2;
  drift.position.set(0, 0.05, -48);
  scene.add(drift);
  var nearWash = new THREE.PointLight(0xffcfa0, 1.35, 18, 2);
  nearWash.position.set(-3.9, 3.0, 4);
  scene.add(nearWash);
  var entry = new THREE.PointLight(0xffc98a, 1.6, 34, 2);
  entry.position.set(0, 3.4, 16);
  scene.add(entry);
  niches.forEach(function (n, i) {
    if (Math.abs(n.z) > 16) return;
    var l = new THREE.PointLight(0xffb45e, 1.1, 7, 2);
    l.position.set(n.side * (HALL_HALF - 0.9), 3.1, n.z);
    scene.add(l);
    n.back.material.emissive.setHex(0x5a3a12);
    n.back.material.emissiveIntensity = 1.5;
  });

  /* ---------- air: dust and blown sand ---------- */
  function points(count, spread, yTop, size, color, opacity) {
    var pos = new Float32Array(count * 3), seed = new Float32Array(count);
    for (var i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = Math.random() * yTop;
      pos[i * 3 + 2] = 18 - Math.random() * 78;
      seed[i] = Math.random() * Math.PI * 2;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var mat = new THREE.PointsMaterial({ color: color, size: size, transparent: true, opacity: opacity,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
    var p = new THREE.Points(geo, mat);
    p.userData.seed = seed;
    scene.add(p);
    return p;
  }
  var dust = points(900, 11, 7.6, 0.035, 0xffe6bd, 0.55);
  var sand = points(260, 12, 1.4, 0.075, 0xe8c48f, 0.4);

  /* ---------- frame ---------- */
  function resize() {
    var w = canvas.clientWidth || window.innerWidth;
    var h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  var mx = 0, my = 0, tmx = 0, tmy = 0;
  window.addEventListener('pointermove', function (e) {
    tmx = (e.clientX / window.innerWidth - 0.5) * 2;
    tmy = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  var clock = new THREE.Clock();
  var frames = 0, acc = 0, dropped = false;

  function tick() {
    requestAnimationFrame(tick);
    var dt = Math.min(clock.getDelta(), 0.05);
    var t = clock.elapsedTime;
    var perf = performance.now();

    mx += (tmx - mx) * 0.045;
    my += (tmy - my) * 0.045;

    if (!reduce) {
      camera.position.x = basePos.x + mx * 0.55 + Math.sin(t * 0.17) * 0.06;
      camera.position.y = basePos.y + my * -0.22 + Math.sin(t * 0.31) * 0.03;
      camera.position.z = basePos.z + Math.sin(t * 0.09) * 0.35;
      camera.lookAt(baseLook.x + mx * 0.9, baseLook.y + my * -0.5, baseLook.z);

      var p = dust.geometry.attributes.position, s = dust.userData.seed;
      for (var i = 0; i < p.count; i++) {
        var y = p.getY(i) + dt * 0.06;
        if (y > 7.6) y = 0.05;
        p.setY(i, y);
        p.setX(i, p.getX(i) + Math.sin(t * 0.5 + s[i]) * dt * 0.05);
      }
      p.needsUpdate = true;

      var q = sand.geometry.attributes.position, s2 = sand.userData.seed;
      for (var j = 0; j < q.count; j++) {
        var z2 = q.getZ(j) + dt * (0.9 + (j % 5) * 0.25);
        if (z2 > 18) z2 = -60;
        q.setZ(j, z2);
        q.setY(j, 0.1 + Math.abs(Math.sin(t * 0.8 + s2[j])) * 0.9);
      }
      q.needsUpdate = true;

      braziers.forEach(function (l) {
        var f = 1.85 + Math.sin(t * 7.3 + l.userData.seed) * 0.22 + Math.sin(t * 3.1 + l.userData.seed) * 0.14;
        l.intensity = f;
        l.userData.flame.scale.setScalar(0.9 + Math.sin(t * 9 + l.userData.seed) * 0.12);
      });
      doorLight.intensity = 3.0 + Math.sin(t * 1.1) * 0.22;
      entry.intensity = 1.5 + Math.sin(t * 0.7 + 1) * 0.15;
    }

    renderer.render(scene, camera);

    acc += performance.now() - perf; frames++;
    if (!dropped && frames === 40) {
      if (acc / frames > 26) { renderer.setPixelRatio(1); dropped = true; }
      frames = 0; acc = 0;
    }
  }
  tick();

  window.__nf = { scene: scene, camera: camera, renderer: renderer };
})();
