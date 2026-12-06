/* اسمع النيل — opt-in river sound. Water, reed and a distant ney, mixed per page. */
(function () {
  if (window.__nileSound) return;
  var isAr = (document.documentElement.lang || "en").toLowerCase().indexOf("ar") === 0;
  var L = {
    hear: isAr ? "اسمع النيل" : "Hear the Nile",
    stop: isAr ? "أوقف الصوت" : "Stop the sound"
  };

  /* ---- styles (owned by this component) ---- */
  var st = document.createElement("style");
  st.textContent =
    ".nv-end{display:flex;align-items:center;gap:.55rem}" +
    "header.nv .nv-sound{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;background:transparent;border:1px solid rgba(201,162,75,.38);border-radius:50%;color:#c9a24b;cursor:pointer;flex-shrink:0;transition:border-color .25s,background .25s}" +
    "header.nv .nv-sound:hover,header.nv .nv-sound:focus-visible{border-color:rgba(201,162,75,.75);background:rgba(201,162,75,.08)}" +
    "header.nv .nv-sound svg{width:20px;height:20px;overflow:visible}" +
    "header.nv .nv-sound .w2{opacity:.45;transition:opacity .3s}" +
    "header.nv .nv-sound .dot{opacity:.35;transition:opacity .3s}" +
    "header.nv .nv-sound[aria-pressed=true]{border-color:rgba(201,162,75,.85);background:rgba(201,162,75,.1)}" +
    "header.nv .nv-sound[aria-pressed=true] .w2,header.nv .nv-sound[aria-pressed=true] .dot{opacity:1}" +
    "header.nv .nv-sound[aria-pressed=true] .w1,header.nv .nv-sound[aria-pressed=true] .w2{animation:nvWave 2.6s ease-in-out infinite}" +
    "header.nv .nv-sound[aria-pressed=true] .w2{animation-delay:.5s}" +
    "@keyframes nvWave{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.4px)}}" +
    "html[data-theme=light] header.nv .nv-sound{color:#6b4f10;border-color:rgba(90,65,20,.45)}" +
    "@media(prefers-reduced-motion:reduce){header.nv .nv-sound .w1,header.nv .nv-sound .w2{animation:none!important}}" +
    "@media print{header.nv .nv-sound{display:none}}";
  document.head.appendChild(st);

  /* ---- button ---- */
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "nv-sound";
  btn.setAttribute("aria-pressed", "false");
  btn.setAttribute("aria-label", L.hear);
  btn.title = L.hear;
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path class="w1" d="M2.6 15.4c2-2 3.5-2 5.5 0s3.5 2 5.5 0 3.5-2 5.5 0"/><path class="w2" d="M2.6 10.6c2-2 3.5-2 5.5 0s3.5 2 5.5 0 3.5-2 5.5 0"/></g><circle class="dot" cx="19.6" cy="5.4" r="1.5" fill="currentColor"/></svg>';
  var hdr = document.querySelector("header.nv");
  if (hdr) {
    var end = document.createElement("div");
    end.className = "nv-end";
    var burger = hdr.querySelector(".nv-burger");
    if (burger) { hdr.insertBefore(end, burger); end.appendChild(btn); end.appendChild(burger); }
    else { hdr.appendChild(end); end.appendChild(btn); }
  }

  /* ---- mix per page ---- */
  function profile() {
    var p = location.pathname;
    if (/^\/(ar\/)?tools(\/|$)/.test(p)) return { water: .17, reed: .055, ney: 0 };
    if (/^\/(ar\/)?catalog(\/|$)/.test(p)) return { water: .07, reed: .12, ney: .03 };
    if (/^\/(ar\/)?(articles|updates)(\/|$)/.test(p)) return { water: .08, reed: .02, ney: .07 };
    if (/^\/(ar\/)?course(\/|$)/.test(p)) return { water: .1, reed: .03, ney: .12 };
    if (/^\/(ar\/)?$/.test(p)) return { water: .13, reed: .05, ney: .05 };
    return { water: .11, reed: .04, ney: .02 };
  }

  var ctx = null, master = null, built = false, on = false, drift = null, phraseTimer = null, P = null, nodes = [];

  function noise(secs) {
    var n = Math.floor(ctx.sampleRate * secs), b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }

  function build() {
    P = profile();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    var src = ctx.createBufferSource(); src.buffer = noise(3); src.loop = true;

    /* river: low rumble */
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 520; lp.Q.value = .9;
    var g1 = ctx.createGain(); g1.gain.value = P.water;
    src.connect(lp); lp.connect(g1); g1.connect(master);

    /* river: lapping at the bank */
    var bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1500; bp.Q.value = .7;
    var g2 = ctx.createGain(); g2.gain.value = P.water * .22;
    src.connect(bp); bp.connect(g2); g2.connect(master);
    var lfo = ctx.createOscillator(); lfo.frequency.value = .19;
    var lg = ctx.createGain(); lg.gain.value = P.water * .14;
    lfo.connect(lg); lg.connect(g2.gain); lfo.start();

    /* reeds in the wind */
    var rb = ctx.createBiquadFilter(); rb.type = "bandpass"; rb.frequency.value = 2450; rb.Q.value = 2.4;
    var gr = ctx.createGain(); gr.gain.value = P.reed;
    src.connect(rb); rb.connect(gr); gr.connect(master);
    var lfo2 = ctx.createOscillator(); lfo2.frequency.value = .31;
    var lg2 = ctx.createGain(); lg2.gain.value = P.reed * .55;
    lfo2.connect(lg2); lg2.connect(gr.gain); lfo2.start();

    src.start();
    nodes.push(src, lfo, lfo2);

    /* the water's own drift */
    drift = setInterval(function () {
      if (!ctx || ctx.state !== "running") return;
      var f = 360 + Math.random() * 400;
      lp.frequency.setTargetAtTime(f, ctx.currentTime, 1.4);
      bp.frequency.setTargetAtTime(1200 + Math.random() * 700, ctx.currentTime, 1.8);
    }, 1400);

    if (P.ney > 0) {
      phrase();
      phraseTimer = setInterval(phrase, 23000);
    }
    built = true;
  }

  function note(freq, at, dur) {
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(P.ney, at + .6);
    g.gain.setValueAtTime(P.ney, at + dur - .95);
    g.gain.linearRampToValueAtTime(0.0001, at + dur);
    g.connect(master);

    var o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = freq;
    var o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = freq * 2;
    var g2 = ctx.createGain(); g2.gain.value = .18;
    o2.connect(g2); g2.connect(g);
    var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2100;
    o.connect(lp); lp.connect(g);

    var vib = ctx.createOscillator(); vib.frequency.value = 4.7;
    var vg = ctx.createGain(); vg.gain.value = freq * .006;
    vib.connect(vg); vg.connect(o.frequency); vg.connect(o2.frequency);

    /* breath across the mouthpiece */
    var bn = ctx.createBufferSource(); bn.buffer = noise(1); bn.loop = true;
    var bf = ctx.createBiquadFilter(); bf.type = "bandpass"; bf.frequency.value = freq * 3.1; bf.Q.value = 1.1;
    var bg = ctx.createGain(); bg.gain.value = P.ney * .45;
    bn.connect(bf); bf.connect(bg); bg.connect(master);

    var end = at + dur + .1;
    [o, o2, vib, bn].forEach(function (n) { n.start(at); n.stop(end); });
  }

  function phrase() {
    if (!ctx || !on) return;
    var t = ctx.currentTime + .3, notes = [293.66, 311.13, 369.99];
    var pick = Math.random() < .5 ? notes : [311.13, 293.66, 261.63];
    pick.forEach(function (f, i) { note(f, t + i * 2.9, i === 2 ? 4.2 : 2.6); });
  }

  function start() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) ctx = new AC();
    if (!built) build();
    if (ctx.state === "suspended") ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(2.4, ctx.currentTime, .8);
    on = true;
    btn.setAttribute("aria-pressed", "true");
    btn.setAttribute("aria-label", L.stop); btn.title = L.stop;
    try { sessionStorage.setItem("nilo-sound", "1"); } catch (e) {}
    if (P.ney > 0 && !phraseTimer) { phrase(); phraseTimer = setInterval(phrase, 23000); }
  }

  function stop() {
    on = false;
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, .35);
    }
    if (phraseTimer) { clearInterval(phraseTimer); phraseTimer = null; }
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", L.hear); btn.title = L.hear;
    try { sessionStorage.setItem("nilo-sound", "0"); } catch (e) {}
    if (ctx) setTimeout(function () { if (!on && ctx.state === "running") ctx.suspend(); }, 1600);
  }

  btn.addEventListener("click", function () { on ? stop() : start(); });

  document.addEventListener("visibilitychange", function () {
    if (!ctx || !on) return;
    if (document.hidden) ctx.suspend(); else ctx.resume();
  });

  /* the choice follows the reader from page to page, and starts on their first touch */
  try {
    if (sessionStorage.getItem("nilo-sound") === "1") {
      btn.setAttribute("aria-pressed", "true");
      btn.setAttribute("aria-label", L.stop); btn.title = L.stop;
      var kick = function () {
        document.removeEventListener("pointerdown", kick, true);
        document.removeEventListener("keydown", kick, true);
        if (!on) start();
      };
      document.addEventListener("pointerdown", kick, true);
      document.addEventListener("keydown", kick, true);
    }
  } catch (e) {}

  window.__nileSound = { get on() { return on; }, get state() { return ctx ? ctx.state : "none"; }, get ctx() { return ctx; }, get master() { return master; }, profile: profile };
})();
