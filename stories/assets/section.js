/* Nilowave — Egyptian stories: scroll choreography (GSAP + ScrollTrigger + Lenis) and optional sound. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  var frameMatch = (location.search + location.hash).match(/frame=(\d+)/);
  var frameParam = frameMatch ? frameMatch[1] : null;

  /* ---------- reveal fallback (no GSAP, reduced motion, or frame capture) ---------- */
  function revealAll() {
    document.querySelectorAll("[data-reveal]").forEach(function (el) {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  }

  /* ---------- smooth scroll ---------- */
  var lenis = null;
  if (!reduce && !frameParam && window.Lenis) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 });
    if (hasGsap) {
      lenis.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    }
  }

  /* ---------- sound: off by default, built on first enable ---------- */
  var Sound = (function () {
    var ctx = null, master = null, buffers = {}, enabled = false, last = {};
    var FILES = { whisper: "assets/audio/whisper.mp3", tick: "assets/audio/tick.mp3" };

    function load(name) {
      if (buffers[name]) return Promise.resolve(buffers[name]);
      return fetch(FILES[name])
        .then(function (r) { return r.arrayBuffer(); })
        .then(function (b) { return ctx.decodeAudioData(b); })
        .then(function (buf) { buffers[name] = buf; return buf; })
        .catch(function () { return null; });
    }

    function init() {
      if (ctx) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0;
      master.connect(ctx.destination);
    }

    function play(name, gain, minGap) {
      if (!enabled || !ctx) return;
      var now = ctx.currentTime;
      if (last[name] && now - last[name] < (minGap || 0)) return; // no machine-gun retrigger on fast scroll
      last[name] = now;
      load(name).then(function (buf) {
        if (!buf || !enabled) return;
        var src = ctx.createBufferSource();
        var g = ctx.createGain();
        src.buffer = buf;
        g.gain.value = gain;
        // fade in/out so a fast scroll never clips a sample
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(gain, now + 0.08);
        g.gain.setValueAtTime(gain, now + Math.max(0.1, buf.duration - 0.18));
        g.gain.linearRampToValueAtTime(0, now + buf.duration);
        src.connect(g).connect(master);
        src.start(now);
        src.stop(now + buf.duration + 0.02);
      });
    }

    return {
      enable: function () {
        init();
        if (!ctx) return false;
        enabled = true;
        if (ctx.state === "suspended") ctx.resume();
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 0.6);
        load("whisper"); load("tick"); // lazy: fetched only now
        return true;
      },
      disable: function () {
        enabled = false;
        if (ctx) {
          master.gain.cancelScheduledValues(ctx.currentTime);
          master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
          master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.35);
        }
      },
      whisper: function () { play("whisper", 0.5, 1400); },
      tick: function () { play("tick", 0.22, 900); },
      isOn: function () { return enabled; }
    };
  })();

  var toggle = document.getElementById("soundToggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var on = toggle.getAttribute("aria-pressed") === "true";
      if (on) {
        Sound.disable();
        toggle.setAttribute("aria-pressed", "false");
        toggle.classList.remove("on");
        toggle.querySelector(".txt").textContent = "صوت";
      } else if (Sound.enable()) {
        toggle.setAttribute("aria-pressed", "true");
        toggle.classList.add("on");
        toggle.querySelector(".txt").textContent = "كتم";
      }
    });
  }

  /* ---------- frame capture mode (used to render the scroll film) ---------- */
  if (frameParam) {
    revealAll();
    var y = parseInt(frameParam, 10) || 0;
    window.addEventListener("load", function () {
      window.scrollTo(0, y);
      if (hasGsap) { window.ScrollTrigger.refresh(); window.ScrollTrigger.update(); }
    });
    return;
  }

  /* ---------- mobile menu ---------- */
  (function () {
    var nav = document.querySelector(".nav");
    var burger = nav && nav.querySelector(".nav-burger");
    if (!nav || !burger) return;
    var narrow = window.matchMedia("(max-width:820px)");
    function setOpen(open) {
      nav.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    }
    burger.addEventListener("click", function () {
      setOpen(burger.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (narrow.matches && e.target.closest("ul a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    narrow.addEventListener("change", function (e) {
      if (!e.matches) setOpen(false);
    });
  })();

  if (!hasGsap) { revealAll(); return; }

  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);
  var ST = window.ScrollTrigger;
  var wide = window.matchMedia("(min-width: 901px)");

  /* hero: lines rise, then the whole block eases away */
  gsap.utils.toArray(".hero h1 .line > span").forEach(function (el, i) {
    gsap.fromTo(el, { yPercent: 34, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.15, ease: "expo.out", delay: 0.12 * i });
  });
  gsap.fromTo(".hero .sub, .hero .meta, .hero .kicker",
    { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, delay: 0.35, stagger: 0.1, ease: "power2.out" });

  if (!reduce) {
    gsap.to(".hero", {
      opacity: 0.15, yPercent: -8, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
    });
    gsap.to(".aurora .glow.a", {
      scale: 1.35, opacity: 0.65, ease: "none",
      scrollTrigger: { trigger: ".sequence", start: "top bottom", end: "bottom top", scrub: true }
    });
    gsap.to(".aurora .glow.b", {
      scale: 0.8, opacity: 1, ease: "none",
      scrollTrigger: { trigger: ".sequence", start: "top center", end: "bottom top", scrub: true }
    });
  }

  document.querySelectorAll(".story").forEach(function (section, index) {
    var copy = section.querySelectorAll("[data-reveal]");
    var plate = section.querySelector("[data-cover]");
    var coverImg = plate ? plate.querySelector("img") : null;
    var thumbs = section.querySelectorAll("[data-drift]");

    gsap.set(copy, { opacity: 0, y: 12 });
    gsap.to(copy, {
      opacity: 1, y: 0, duration: 1.1, stagger: 0.14, ease: "power1.out",
      scrollTrigger: { trigger: section, start: "top 78%", once: true }
    });

    if (reduce) return;

    if (coverImg) {
      gsap.fromTo(coverImg, { yPercent: -6, scale: 1.1 }, {
        yPercent: 6, scale: 1, ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
    }

    if (wide.matches) {
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: section, start: "top top", end: "+=90%", scrub: 0.8, pin: true, anticipatePin: 1,
          onEnter: function () { Sound.whisper(); },
          onEnterBack: function () { Sound.tick(); }
        }
      });
      tl.to(plate, { yPercent: -6, rotateX: 4, rotateY: -3, ease: "none" }, 0);

      tl.to(section.querySelector(".num"), { xPercent: -8, opacity: 0.55, ease: "none" }, 0);
      tl.call(function () { Sound.tick(); }, null, 0.45);
    } else {
      ST.create({
        trigger: section, start: "top 60%", once: true,
        onEnter: function () { Sound.whisper(); }
      });
    }
  });

  ST.create({
    trigger: ".closing", start: "top 80%", once: true,
    onEnter: function () { Sound.tick(); }
  });

  window.addEventListener("resize", function () { ST.refresh(); });
  window.addEventListener("load", function () { ST.refresh(); });
})();
