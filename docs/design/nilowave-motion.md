# Nilowave motion and effects: what actually runs

Reference for building another site (Warakeet) on Nilowave's motion language. Everything below was read from the code that ships, with the file and line. Values are the ones in the repo, not intentions.

## 1. The rules the motion follows

- Two speeds only. Small interface moves are 0.5 s, hero and section entrances are 0.6-0.8 s. Nothing in between, nothing slower except ambient loops.
- One easing family: `cubic-bezier(.2,.7,.2,1)` for entrances and rises, `ease` for small card moves, `cubic-bezier(.3,0,.2,1)` for the ink write, `linear` for continuous loops (waves, rays, drifting backgrounds).
- Stagger by index, never by hand: 0.05 s steps for list items, 0.06-0.12 s for cards and stat blocks, capped at 0.24 s so the last item never waits long.
- Entrances move on one axis only: 10-18 px of `translateY`, sometimes with `scale(.985)`. No sliding from the sides, no blur, no bounce.
- Every ambient loop (waves, sun, shimmer, rays) is `infinite`, sits behind content, and is switched off under `prefers-reduced-motion: reduce`.
- Loops that leave the screen stop: `assets/js/motion-pause.js` pauses infinite animations that are not in the viewport.
- Colour is never animated by hue. Where something "shimmers" it is a gradient's `background-position`, clipped to text.

## 2. Site-wide effects (the marketing pages)

| Effect | What moves | Timing | Trigger | Where |
| --- | --- | --- | --- | --- |
| Wave drift | the hero's wave band, `background-position` 0 to 280px | `36s linear infinite` | always | `assets/css/vision.css:15` |
| Sun breath | the sun disc, scale 1 to 1.06 plus opacity .55 to .78 | `7s ease-in-out infinite` | always | `vision.css:92`, `vision.css:106` |
| Sun halo | the glow ring, scale .92 to 1.06, opacity .55 to 1 | `7s ease-in-out infinite` | always | `vision.css:96`, `vision.css:97` |
| Sun rays | ray group rotation 0 to 360deg | `60s linear infinite` | always | `vision.css:98`, `vision.css:105` |
| Moon breath | moon disc, same shape as the sun | `7s ease-in-out infinite` | always | `vision.css:99`, `vision.css:101` |
| Gold shimmer on text | gradient `background-position` 120% to -60%, clipped to the word | `6s ease-in-out infinite` | always | `vision.css:110`, `vision.css:112` |
| Wave slide | wave strip scale 1.9, translateX -1.2% to 1.2% | `20s ease-in-out infinite alternate` | always | `vision.css:113`, `vision.css:114` |
| Section reveal | `.reveal` blocks get `.in` and settle | class swap, no transition on the block itself | on parse, immediately | `assets/js/reveal-first.js:2` |
| Nefer breathing | emblem opacity .75 to 1 | infinite, in file | always | `assets/nefer/nefer.css:17` |
| Nefer drop | small element translateY -4 to 4 px, opacity .35 to 1 | infinite, in file | always | `assets/nefer/nefer.css:49` |
| Studio flow line | `stroke-dashoffset` to -160 (a line that keeps drawing) | infinite, in file | always | `assets/css/studio.css:14` |
| Studio breathe | scale 1 to 1.06, opacity .5 to .85 | infinite, in file | always | `assets/css/studio.css:18` |
| Product card preview | 12 small keyframes: fade, row in from -6px, pop from scale .86, bar grow, line draw (`stroke-dashoffset` 260 to 0), dot blink, sweep 96px, flip, shift, deck, hop | per keyframe, all short | only while the card is in view (IntersectionObserver) | `assets/css/pcard-preview.css:30-57`, `assets/js/pcard-preview.js:179` |

## 3. App effects

### 3.1 Nilo Courses: the ink reveal (the one to copy)

Five parts, all driven by one class `ink-run` on `<html>`, added by `js/ink.js` through a MutationObserver once the hero exists (`nilo-courses/js/ink.js:13`).

| Part | What moves | Timing | Where |
| --- | --- | --- | --- |
| Page comes up | hero opacity 0 to 1, translateY 10px to 0 | `.7s ease both` | `nilo-courses/css/app.css:362` |
| Ink writes the title | `mask-size` 0% to 300% of a soft gradient mask, right to left (`linear-gradient(270deg, ...)` with stops at 30/46/64%) | `1.9s cubic-bezier(.3,0,.2,1) .25s forwards` | `app.css:376`, mask on `.nh-title` |
| Nib | a 22px blurred gold bar that travels across the title width, opacity 0 to .95 to 0 | same 1.9s, same easing, same .25s delay, distance set from the title's measured width | `app.css:386`, `js/ink.js` |
| Tag dries | tag opacity 0 to 1, translateY 5px to 0 | `.7s ease 1.5s forwards` | `app.css:378` |
| Ink pools under the cards | a blurred gold radial band under `.tiles`, `scaleY(.05)` to 1, opacity 0 to .95 to .7 | `1.1s cubic-bezier(.22,.7,.2,1) 1.55s forwards` | `app.css:400` |

The whole sequence is 2.65 s from the first paint of the hero. Under reduced motion every part is off and the title is plain (`app.css` reduced-motion block).

### 3.2 Nilo Freelance: the gold sparks

| Part | Value |
| --- | --- |
| Particle | 3 to 6.4 px circle, radial gold gradient `#F3DCA6 → #C9A24B`, 6px gold glow |
| Count | 14 per burst |
| Direction | mostly upward, `-90deg` with a ±43deg fan |
| Distance | 32 to 88 px |
| Life | 620 to 1080 ms per particle, plus 0 to 90 ms delay |
| Motion | `translate3d(0,0,0) scale(.55)` opacity 0 → opacity 1 at 14% → `translate3d(dx,dy,0) scale(1)` opacity 0, `cubic-bezier(.2,.7,.3,1)` forwards |
| Layer | fixed, full screen, `pointer-events:none`, z-index 9999, removed 1.5 s after the burst |
| Trigger | a task moved to done: the card button (`js/app2.js:209`), the task form save (`js/app2.js:206`), and drag and drop onto the done column (`js/app2.js:218`) |
| Off | `prefers-reduced-motion`, `?fx=off`, or a battery under 20% and not charging |
| Where | `nilo-freelance/css/app.css:451-461`, `nilo-freelance/js/fx.js` |

The device gate that used to switch this off on machines reporting fewer than 4 cores or 4 GB is gone (commit `db4dabd2`): it was why the effect never appeared in headless captures.

### 3.3 Nilo Finishes

| Effect | Value | Where |
| --- | --- | --- |
| Gold shimmer on the hero accent word | gradient `background-position` 0% to 100%, clipped to text, `4.5s ease-in-out infinite` | `nilo-finishes/css/theme.css:99-100` |
| Stats rise | `.6s cubic-bezier(.2,.7,.2,1) both`, stagger .12 s | `nilo-finishes/css/finishes.css:125-128` |
| Route change | every direct child of `.content` rises 12px, `.5s cubic-bezier(.2,.7,.2,1) both`, stagger .05 s up to .24 s | `finishes.css:136-140` |
| Sun float / spin / halo / wave | 7s float, spin loop, halo scale .94 to 1.06, wave translateX -180px | `finishes.css:111-117` |

### 3.4 Nilo Cars

| Effect | Value | Where |
| --- | --- | --- |
| Gauge needle | `rotate(-120deg)` → 118deg at 55% → 94deg at 72% → 104deg at 100% (the overshoot settle) | `nilo-cars/css/app.css:357` |
| Gauge boot fill | `stroke-dashoffset` to 0 | `app.css:356` |
| Tap feedback | opacity 0 → 1 at 18% → 0 | `app.css:308` |
| Road lines | `translateX` ±78px, mirrored for RTL | `app.css:222-224` |

The gauge only animates once the script marks the block: `js/fx.js` adds `.fx-ok`, and `.fxgauge.on` starts the needle. Reading a class the script never set was a real bug, fixed in commit `192fffee`.

## 4. What is different between the site and the apps

- The site's effects are ambient and endless: waves, sun, shimmer. The apps' signature effects are one-shot and event-driven: ink on arrival, sparks on completion.
- The site staggers by `nth-child` in CSS. The apps stagger by index in the rendered markup.
- The site has no scroll-triggered animation beyond `.reveal` on parse and IntersectionObserver pausing for card previews. There is no parallax anywhere.
- The apps keep the same easing family as the site, so an app's entrance and a site section entrance feel like the same hand.

## 5. If Warakeet copies this, copy these values

1. Durations: .5 s interface, .6-.8 s entrances, 1.9 s for the ink write, 1.1 s for the pool.
2. Easings: `cubic-bezier(.2,.7,.2,1)`, `cubic-bezier(.3,0,.2,1)`, `cubic-bezier(.22,.7,.2,1)`, `linear` for loops.
3. Entrances: 10-18px on Y, opacity 0 to 1, stagger 0.05-0.12 s, capped at 0.24 s.
4. Ambient: slow and low contrast, 6-60 s loops, behind content, off under reduced motion.
5. One signature moment per page, not five. On Nilowave that is the ink write on Courses and the sparks on Freelance.
