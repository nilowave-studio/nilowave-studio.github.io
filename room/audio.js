/* Temple walk — audio beds. Four layers, loaded by name so the masters can drop in
   without touching code. Nothing here draws or synthesises: it only plays the files
   in audio/. Missing files are skipped quietly, so the walk works before they arrive. */
(function () {
  var BASE = '/room/audio/', V = 3; /* bump V with every master swap so the browser cannot serve the old bytes */
  var FILES = {
    room: 'room-tone.mp3',
    steps: 'footsteps.mp3',
    drone: 'distant-drone.mp3',
    swell: 'portal-swell.mp3'
  };
  var LEVEL = { room: 0.45, steps: 0.6, drone: 0.55, swell: 0.85 };
  /* footsteps.mp3 is a single step (0.62 s), so it is fired per stride, not looped */
  var STRIDE = 0.0034, MIN_GAP = 0.34, MIN_VEL = 0.012;
  var mute = /[?&]mute=1/.test(location.search);

  var ctx = null, nodes = {}, started = false, failed = {}, loaded = [];
  var lastP = 0, lastT = 0, swellDone = false;
  var stepBuf = null, stepGain = null, stepPan = null, walkDist = 0, lastStep = 0, stepsPlayed = 0;

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function fetchBuffer(c, name) {
    var url = BASE + FILES[name] + '?v=' + V;
    return fetch(url, { cache: 'default' }).then(function (r) {
      if (!r.ok) { failed[name] = r.status; return null; }
      return r.arrayBuffer();
    }).then(function (ab) {
      if (!ab) return null;
      return new Promise(function (res) {
        c.decodeAudioData(ab, res, function () { failed[name] = 'decode'; res(null); });
      });
    }).catch(function (e) { failed[name] = 'fetch'; return null; });
  }

  function loop(name, buffer) {
    var c = ensure(), s = c.createBufferSource(), g = c.createGain();
    s.buffer = buffer; s.loop = true; g.gain.value = 0;
    s.connect(g).connect(c.destination);
    s.start(0);
    nodes[name] = { s: s, g: g };
  }

  function start() {
    if (started || mute) return;
    var c = ensure();
    if (!c) return;
    started = true;
    var names = Object.keys(FILES);
    Promise.all(names.map(function (n) { return fetchBuffer(c, n); })).then(function (bufs) {
      var map = {};
      names.forEach(function (n, i) { map[n] = bufs[i]; if (bufs[i]) loaded.push(n); });
      ['room', 'drone'].forEach(function (n) { if (map[n]) loop(n, map[n]); });
      if (map.steps) {
        stepBuf = map.steps;
        stepGain = c.createGain(); stepGain.gain.value = LEVEL.steps;
        stepGain.connect(c.destination);
      }
      if (map.swell) {
        var s = c.createBufferSource(), g = c.createGain();
        s.buffer = map.swell; g.gain.value = LEVEL.swell;
        s.connect(g).connect(c.destination);
        nodes.swell = { s: s, g: g };
      }
      api.loaded = loaded;
      api.failed = failed;
      if (nodes.room) nodes.room.g.gain.setTargetAtTime(LEVEL.room, c.currentTime, 1.1);
      tick();
    });
  }

  function progress() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    return h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
  }

  function playStep() {
    var c = ctx;
    if (!c || !stepBuf) return;
    var s = c.createBufferSource(), pan = c.createStereoPanner(), g = c.createGain();
    s.buffer = stepBuf;
    g.gain.value = 0.85 + Math.random() * 0.3;
    pan.pan.value = (Math.random() * 2 - 1) * 0.18;
    s.connect(g).connect(pan).connect(stepGain);
    s.start(0);
    stepsPlayed++;
    api.stepsPlayed = stepsPlayed;
  }

  function tick() {
    var c = ctx;
    if (!c) return;
    var p = progress(), now = c.currentTime, dt = Math.max(0.008, now - (lastT || now - 0.016));
    /* one step per stride: distance-driven, rate-limited, silent while standing still */
    var vel = Math.abs(p - lastP) / dt;
    if (stepBuf) {
      walkDist += Math.abs(p - lastP);
      if (vel > MIN_VEL && walkDist >= STRIDE && now - lastStep >= MIN_GAP) {
        walkDist = 0; lastStep = now; playStep();
      }
      if (vel <= MIN_VEL) walkDist = 0;
    }
    /* the distant drone grows as the corridor opens */
    if (nodes.drone) {
      var d = p < 0.28 ? 0 : (p - 0.28) / 0.62;
      nodes.drone.g.gain.setTargetAtTime(LEVEL.drone * Math.min(1, d), now, 0.5);
    }
    /* the portal swell: once, as the doorway fills the frame */
    if (nodes.swell && !swellDone && p > 0.9) {
      swellDone = true;
      nodes.swell.s.start(0);
    }
    if (swellDone && p < 0.7) swellDone = false;
    lastP = p; lastT = now;
    requestAnimationFrame(tick);
  }

  var api = {
    start: start,
    cue: function (name) {
      if (name === 'swell' && nodes.swell) { try { nodes.swell.s.start(0); } catch (e) {} }
    },
    level: function (name, v) {
      if (name === 'steps' && stepGain) { stepGain.gain.setTargetAtTime(v, ctx.currentTime, 0.2); return; }
      if (nodes[name]) nodes[name].g.gain.setTargetAtTime(v, ctx.currentTime, 0.2);
    },
    step: function () { playStep(); },
    loaded: loaded, failed: failed, files: FILES
  };
  window.__walkAudio = api;

  /* the Enter button is the user gesture that unlocks audio */
  var go = document.getElementById('entry-go');
  if (go) go.addEventListener('click', start, { once: true });
  window.addEventListener('pointerdown', start, { once: true });
  window.addEventListener('keydown', start, { once: true });
})();
