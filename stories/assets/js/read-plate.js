/* The engraved read plate: the seal leaves its place the moment the story
   opens, then the link goes where it was always going. Transform and opacity
   only, nothing that moves the layout, and nothing at all when the reader has
   asked for reduced motion or is opening the link in another tab. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a.read");
    if (!a) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (reduce.matches) return;
    e.preventDefault();
    a.classList.add("is-open");
    var href = a.getAttribute("href");
    setTimeout(function () { window.location.href = href; }, 220);
  });
})();
