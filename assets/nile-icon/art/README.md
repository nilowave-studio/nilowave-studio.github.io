# Drawings for the eight scenes

One file per scene, named `scene-1.svg` … `scene-8.svg`, 1200×1200 viewBox.

`scripts/build-nile-icon.py` inlines each file into both pages (`nile-icon/index.html`
and `ar/nile-icon/index.html`) at build time. That is why the drawings ship as inline
SVG and not as `<img>`: the scroll animation has to reach the paths themselves.

The build does three things to every file it inlines:

- strips `width`/`height` so the drawing fills the art column (63% of the frame),
- adds `pathLength="1000"` to every shape, so one dash length works for all of them,
- marks stroke-only shapes with `data-draw`: those draw themselves in as the scene
  scrolls. Anything with a fill fades and rises instead, so filled art still works.

Palette: navy `#0B1220`, gold `#C9A24B`, teal `#3F7D8C`, paper ink `#EDE6D6`.
If a file is missing, its scene renders with the text only and the slot stays marked
`data-art="scene-N"` so the gap is visible in review, never silent.
