# Share cards (OG images), 1200x630

One card per episode, one card per language, built from the same art and the
same type as the book covers.

## What is here, and what the handoff zip was missing

The handoff (`og-handoff.zip`) shipped `og-template.html`, `og-fill.js` and a
`make-og.mjs` that called a `serve.mjs` and expected a `/covers` + `/reader/fonts`
tree. **`serve.mjs` and that tree were not in the zip**, so `make-og.mjs` could
not run as delivered. This copy builds its own render root under `/tmp/og-render`
and serves it with `node:http`: nothing is written into the site tree, and the
delivered template runs unchanged.

`og-template-en.html` is new: the same card mirrored for English (art flipped so
the subject stays clear of the text, block on the left, gradient from the left).

## Fonts

- Arabic card: the site's Amiri (`stories/hatshepsut/fonts`), same as the covers.
- English card: **Cormorant Garamond** 400/600 latin (`assets/fonts`), the serif
  the site already pairs with its Arabic headings. Nothing new is shipped.

## Run

```sh
# puppeteer-core is not a dependency of the site; point at an installed copy
export OG_PUPPETEER=/path/to/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js

node tools/og/make-og.mjs /tmp/og-ar.png '?art=../reader/assets/art01.jpg&series=قصص مصرية · نايلو ويف&t1=حتشبسوت&t2=ورحلة بونت&ep=الحلقة الأولى' ar
node tools/og/make-og.mjs /tmp/og-en.png '?art=../reader/assets/art01.jpg&series=Egyptian Stories · a Nilowave series&t1=Hatshepsut&t2=The journey to Punt&ep=Episode one' en
```

`?art` is relative to the render root, so `../reader/assets/art01.jpg` is the art
the script copied out of `stories/hatshepsut/assets/`. Any field left out falls
back to the template's own text.

## Design rules (from the handoff)

- No diacritics in the Arabic title: they collide with the line above and turn to
  mush at 300px, which is the size a WhatsApp link preview actually shows.
- Art on one side, navy gradient on the other, title on the gradient.
- The mark (NILOWAVE + نايلو ويف) small, bottom, opposite the title.
- No drawn elements: the art and the type only.

## Acceptance

Looked at 1200x630 and at 300px wide: the title reads in both.
