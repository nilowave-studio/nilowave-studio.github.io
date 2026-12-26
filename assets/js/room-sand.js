/* Sand micro-interaction for /room/: a static sand layer on the corridor floor and the
   plinth edges, plus a small ring of grains that steps aside under the pointer and
   settles back when it leaves. One BufferGeometry, one Points draw call, all motion in
   the vertex shader (a uniform per frame, no per-grain JS loop). It reads the scene that
   walk.js already built and never touches the walk, the door or the audio. */
(function () {
  "use strict";
  var tw = window.__tw;
  if (!tw || !tw.scene || !tw.renderer || !window.THREE) return;
  var scene = tw.scene, camera = tw.camera, renderer = tw.renderer;

  var mq = function (q) { try { return window.matchMedia(q).matches; } catch (e) { return false; } };
  var reduce = mq("(prefers-reduced-motion: reduce)");
  var coarse = mq("(pointer: coarse)");
  var dm = navigator.deviceMemory || 0, hc = navigator.hardwareConcurrency || 0;
  var weak = (dm && dm <= 4) || (hc && hc <= 4);

  var CAP = coarse ? 60000 : 80000;
  if (weak) CAP = Math.min(CAP, 40000);
  var MIN = 15000;
  var LADDER = true;
  try { if (/[?&]sand=full/.test(location.search)) LADDER = false; } catch (e) {}
  var FLOOR_Z0 = 9, FLOOR_Z1 = -41, FLOOR_X = 4.3;
  var PLINTHS = [];
  for (var i = 0; i < 6; i++) PLINTHS.push([(i % 2 === 0 ? -1 : 1) * 1.6, -9.5 - i * 7]);

  var geo = null, pts = null, uni = null;
  var count = CAP, active = true, frozen = false;
  var fps = 0, tier = weak ? 0 : 1, last = 0, frames = 0, acc = 0, winStart = 0;
  var ptr = { x: 0, y: 0 }, want = { x: 0, y: 0 }, press = 0, lastMove = -1e9, raf = 0, hold = null;

  function build() {
    var n = CAP;
    var pos = new Float32Array(n * 3);
    var seed = new Float32Array(n);
    for (var k = 0; k < n; k++) {
      var x, y, z, r = Math.random();
      if (r < 0.20) {                                  /* ring of grains at a plinth foot */
        var p = PLINTHS[(Math.random() * PLINTHS.length) | 0];
        var a = Math.random() * Math.PI * 2, rad = 0.70 + Math.random() * 0.10;
        x = p[0] + Math.cos(a) * rad; z = p[1] + Math.sin(a) * rad; y = 0.02 + Math.random() * 0.05;
      } else if (r < 0.58) {                           /* the floor's outer band, against the walls */
        var side = Math.random() < 0.5 ? -1 : 1;
        x = side * (2.15 + Math.random() * (FLOOR_X - 2.15));
        z = FLOOR_Z1 + Math.random() * (FLOOR_Z0 - FLOOR_Z1); y = 0.012 + Math.random() * 0.03;
      } else {                                         /* the walking strip itself */
        x = (Math.random() * 2 - 1) * 2.15;
        z = FLOOR_Z1 + Math.random() * (FLOOR_Z0 - FLOOR_Z1); y = 0.012 + Math.random() * 0.03;
      }
      pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z;
      seed[k] = Math.random();
    }
    geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, (FLOOR_Z0 + FLOOR_Z1) / 2), 60);

    uni = {
      uPointer: { value: new THREE.Vector2(0, 0) },
      uRes: { value: new THREE.Vector2(1, 1) },
      uPress: { value: 0 },
      uRadius: { value: 100 },
      uPxToView: { value: 0.002 },
      uSizePx: { value: 1.7 },
      uColor: { value: new THREE.Color(0.30, 0.215, 0.115) }
    };
    var mat = new THREE.ShaderMaterial({
      uniforms: uni, transparent: true, depthWrite: false, depthTest: true,
      vertexShader: [
        "attribute float aSeed;",
        "uniform vec2 uPointer; uniform vec2 uRes;",
        "uniform float uPress; uniform float uRadius; uniform float uPxToView; uniform float uSizePx;",
        "varying float vFade;",
        "void main(){",
        "  vec4 mv = modelViewMatrix * vec4(position,1.0);",
        "  vec4 clip = projectionMatrix * mv;",
        "  vec2 scr = (clip.xy/clip.w*0.5+0.5)*uRes;",
        "  float depth = max(0.35, -mv.z);",
        "  vec2 d = scr - uPointer;",
        "  float r = uRadius*(0.82+0.42*aSeed);",
        "  float dist = length(d);",
        "  float f = smoothstep(r, r*0.12, dist);",
        "  vec2 dir = dist>0.001 ? d/dist : vec2(0.0,1.0);",
        "  float ang = (aSeed-0.5)*1.1;",
        "  float ca = cos(ang), sa = sin(ang);",
        "  vec2 rd = vec2(dir.x*ca-dir.y*sa, dir.x*sa+dir.y*ca);",
        "  float e = uPress*(2.0-uPress);",
        "  float push = f*e*(26.0+26.0*aSeed);",
        "  mv.xy += rd*push*depth*uPxToView;",
        "  gl_Position = projectionMatrix*mv;",
        "  gl_PointSize = clamp(uSizePx*(8.0/depth),1.0,2.6);",
        "  vFade = (1.0-smoothstep(26.0,62.0,depth))*(0.5+0.5*aSeed);",
        "}"
      ].join("\n"),
      fragmentShader: [
        "uniform vec3 uColor;",
        "varying float vFade;",
        "void main(){",
        "  vec2 q = gl_PointCoord-0.5;",
        "  float m = smoothstep(0.5,0.18,length(q));",
        "  float a = m*clamp(vFade,0.0,1.0)*0.9;",
        "  if(a<0.02) discard;",
        "  gl_FragColor = vec4(uColor,a);",
        "}"
      ].join("\n")
    });
    pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    pts.renderOrder = 2;
    scene.add(pts);
    resize();
    geo.setDrawRange(0, count);
    window.__sand = { get ladder() { return LADDER; }, get count() { return count; }, get cap() { return CAP; }, get fps() { return Math.round(fps); },
      get tier() { return tier; }, get frozen() { return frozen; }, get reduced() { return reduce; },
      get coarse() { return coarse; },
      test: function (x, y, pr) { hold = pr; want.x = x; want.y = y; ptr.x = x; ptr.y = y; press = pr; lastMove = performance.now(); if (uni) { uni.uPointer.value.set(x, y); uni.uPress.value = pr; } }, get press() { return +press.toFixed(2); }, set count(v) { setCount(v); } };
    if (!reduce) { loop(); window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onMove, { passive: true });
      window.addEventListener("pointerup", function () { lastMove = -1e9; }, { passive: true });
      window.addEventListener("pointercancel", function () { lastMove = -1e9; }, { passive: true });
      document.addEventListener("visibilitychange", onVis);
    }
  }

  function resize() {
    if (!uni) return;
    var h = renderer.domElement.height || window.innerHeight;
    uni.uRes.value.set(window.innerWidth, window.innerHeight);
    var f = camera.fov * Math.PI / 180;
    uni.uPxToView.value = 2 * Math.tan(f / 2) / (window.innerHeight || 1);
    uni.uSizePx.value = (renderer.getPixelRatio ? renderer.getPixelRatio() : 1) * 1.15;
    uni.uRadius.value = Math.min(window.innerWidth, window.innerHeight) < 700 ? 104 : 118;
  }

  function onMove(e) {
    want.x = e.clientX; want.y = e.clientY;
    lastMove = performance.now();
  }
  function onVis() {
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; }
    else if (!raf && !frozen && !reduce) { last = 0; loop(); }
  }
  function setCount(n) {
    count = Math.max(MIN, Math.min(CAP, n | 0));
    if (geo) geo.setDrawRange(0, count);
  }

  function loop() {
    raf = requestAnimationFrame(loop);
    var now = performance.now();
    var rawDt = last ? (now - last) / 1000 : 0.016;
    var realDt = Math.min(0.3, rawDt);
    var dt = Math.min(0.05, realDt);
    last = now;
    frames++; acc += dt;
    if (!winStart) winStart = now;
    if (now - winStart >= 1000) {
      fps = frames * 1000 / (now - winStart);
      frames = 0; winStart = now;
      if (LADDER && now > 2500) {
        if (fps < 50 && count > MIN) { setCount(count * 0.75); tier = 0; }
        else if (fps < 34 && count <= MIN) { frozen = true; press = 0; uni.uPress.value = 0; cancelAnimationFrame(raf); raf = 0; }
        else if (fps >= 55 && count < CAP && !weak) { setCount(Math.min(CAP, count * 1.1)); }
      }
    }
    var idle = now - lastMove;
    var fresh = Math.max(150, rawDt * 1000 * 1.6);   /* a slow frame must not read as "the pointer left" */
    if (idle > fresh) press = Math.max(0, press - realDt / 0.75);     /* eased return over ~0.75s */
    else press = Math.min(1, press + realDt * 9);
    var k = Math.min(1, dt * 22);                                 /* pointer speed cap: no teleport */
    ptr.x += (want.x - ptr.x) * k; ptr.y += (want.y - ptr.y) * k;
    if (hold !== null) press = hold;
    uni.uPointer.value.set(ptr.x, ptr.y);
    uni.uPress.value = press;
  }

  window.addEventListener("resize", resize);
  /* build after the first rendered frame so nothing delays the LCP */
  var after = function () { if (window.requestIdleCallback) requestIdleCallback(build, { timeout: 1200 }); else setTimeout(build, 120); };
  requestAnimationFrame(function () { requestAnimationFrame(after); });
})();
