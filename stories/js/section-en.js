/* Nilowave — Egyptian Stories, English edition.
   Scroll choreography for /stories/: GSAP + ScrollTrigger + Lenis.
   Same motion as the Arabic section (stories/assets/section.js) without the audio layer. */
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

  if (!hasGsap) { revealAll(); return; }

  var gsap = window.gsap;
  gsap.registerPlugin(window.ScrollTrigger);
  var ST = window.ScrollTrigger;
  var wide = window.matchMedia("(min-width: 901px)");

  /* reduced motion: everything is simply on the page, nothing is hidden or pinned */
  if (reduce) {
    revealAll();
  } else {
    /* hero: lines rise, then the whole block eases away */
    gsap.utils.toArray(".hero h1 .line > span").forEach(function (el, i) {
      gsap.fromTo(el, { yPercent: 34, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.15, ease: "expo.out", delay: 0.12 * i });
    });
    gsap.fromTo(".hero .sub, .hero .meta, .hero .kicker",
      { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, delay: 0.35, stagger: 0.1, ease: "power2.out" });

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

  if (reduce) return;

  document.querySelectorAll(".story").forEach(function (section) {
    var copy = section.querySelectorAll("[data-reveal]");
    var plate = section.querySelector("[data-cover]");
    var coverImg = plate ? plate.querySelector("img") : null;

    gsap.set(copy, { opacity: 0, y: 12 });
    gsap.to(copy, {
      opacity: 1, y: 0, duration: 1.1, stagger: 0.14, ease: "power1.out",
      scrollTrigger: { trigger: section, start: "top 78%", once: true }
    });

    if (coverImg) {
      gsap.fromTo(coverImg, { yPercent: -6, scale: 1.1 }, {
        yPercent: 6, scale: 1, ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
    }

    if (wide.matches && plate) {
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: section, start: "top top", end: "+=90%", scrub: 0.8, pin: true, anticipatePin: 1
        }
      });
      tl.to(plate, { yPercent: -6, rotateX: 4, rotateY: 3, ease: "none" }, 0);
      var num = section.querySelector(".num");
      if (num) tl.to(num, { xPercent: 8, opacity: 0.55, ease: "none" }, 0);
    } else {
      ST.create({ trigger: section, start: "top 60%", once: true });
    }
  });

  window.addEventListener("resize", function () { ST.refresh(); });
  window.addEventListener("load", function () { ST.refresh(); });
  if (wide.addEventListener) wide.addEventListener("change", function () { ST.refresh(); });
})();
