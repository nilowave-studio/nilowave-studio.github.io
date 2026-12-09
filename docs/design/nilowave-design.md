# Nilowave design file

One page that holds the visual rules the site and the four apps actually follow. Written from the code, not from taste: every value below exists in the repository today. Where two surfaces disagree, the drift is named instead of hidden.

Scope: the site (`/`), the four apps (`nilo-freelance`, `nilo-cars`, `nilo-finishes`, `nilo-courses`), the tools, and the store pages.

---

## 1. Identity

Deep navy ground, gold as the only accent, warm paper white for text. The feel is engraved paper, not glassy SaaS. Green is a frame colour (nav) and never a content accent.

**Media rule, from 9 December 2026: real photographs or realistic renders only.** No vector artwork, no illustration, no hand drawing on any surface. Interface glyphs (a chevron, a search magnifier, a status tick) are not artwork and stay. Charts drawn from data are not artwork either: a floor plan has to follow the measurements. Anything decorative that used to be drawn gets replaced with a photograph or a render.

---

## 2. Colour tokens

Canonical set, from `nilo-freelance/css/app.css` and `nilo-finishes/css/app.css`:

| Token | Value | Use |
| --- | --- | --- |
| `--ink` / `--bg` | `#0B1220` | page ground |
| `--panel` | `#111A2E` | cards, sheets |
| `--panel2` | `#16213a` | raised rows, inputs |
| `--line` | `#243049` | hairlines, card borders |
| `--gold` | `#C9A24B` | accent, active state, figures |
| `--gold2` | `#e0bf72` | gradient partner, hover |
| `--text` | `#EAE6DA` | body text |
| `--mute` | `#9AA3B5` | secondary text |
| `--in` | `#5fc9a0` | positive, done |
| `--out` | `#f08a7a` | negative, overdue |
| `--warn` | `#e8b24a` | attention |

Gold on navy measures 9.9:1, and 6.2:1 on the light footer paper.

The site-wide palette in `assets/theme/theme.css` uses a different naming scheme (`--kb-0b1220`, `--kt-c9a24b`, `--rgb-201-162-75`). Same colours, different names.

**Known drift:** `nilo-cars/css/app.css` names the same palette `--navy`, `--navy2`, `--navy3`, and puts text in `--ink` (`#e9e4d6`) rather than `--text`. Same look, different vocabulary. Any new component written for Cars has to use the Cars names or it will render colourless.

---

## 3. Type

| Family | Role | Where |
| --- | --- | --- |
| Cormorant Garamond | display serif: figures, headings on English surfaces | site, apps |
| Cairo | Arabic UI text | apps (46 rules) |
| IBM Plex Sans Arabic | Arabic display headings | nilometer, hero titles |
| Inter | Latin UI text, labels, chips | all |
| JetBrains Mono | numbers that must not jitter | sheetcount, tables |
| Nilo Cert Serif | certificates only | nilo-courses |

Rules: prices and measurements in Latin digits; counts and years on Arabic surfaces in Arabic-Indic digits; never mix the two scripts inside one sentence or one line. In Arabic the percent sign leads the number (`٪٢٥`). Decimal fractions in Arabic are avoided entirely: write `١٠ م و٩٧ سم`, not a separator that vanishes at 15px.

---

## 4. Shape and space

Radii in use: `8px` (chips, inputs), `10px` (small cards, media), `14px` (cards), `16px` (sheets), `20px` (hero panels), `999px` (pills). Card borders are `1px solid rgba(201,162,75,.22)` on navy and `rgba(138,106,40,.28)` on light paper. Shadows are one soft drop, never stacked.

---

## 5. RTL

Direction is a first-class rule, not a mirror at the end.

- Layout uses logical properties: `margin-inline`, `padding-inline`, `inset-inline`, `text-align:start`.
- Icons that imply direction flip with `[dir=rtl] … { transform: scaleX(-1) }`.
- Time axes and charts stay left-to-right in both languages; the surrounding text does not.
- A widget's own type rules must carry the wrapper class, or a page rule such as `.legal p` wins and the widget silently shrinks.
- Arabic surfaces get Arabic names, months and alt text, in formal MSA.

---

## 6. Motion

Every effect is optional, cheap, and off under `prefers-reduced-motion`. Each honours `?fx=off`, and the heavier ones take `?fx=force` for checking.

| Effect | Where | Duration |
| --- | --- | --- |
| Gold shimmer across the hero word | Finishes | 4.5s loop |
| Production-years gauge sweep | Cars library cards | 1.1s count-up |
| Gold sparks on task done | Freelance | 0.6–1.1s, event-driven |
| Ink write-in of the hero title | Courses | 1.35s, once per load |

An effect must be visible on the live surface, not only in a local render, and a gate class has to be set by the same script that reads it.

---

## 7. Components

- **Card** (`.card`): panel ground, hairline border, `14px` radius, header row `.card-h` with title left and a gold chip right.
- **Chip** (`.chip`, `.chip.gold`): pill, `999px`, gold text on `rgba(201,162,75,.12)`.
- **Button** (`.btn`): gold fill with navy text for the primary action; `.btn.ghost` for the second action; `.btn.sm` inside dense rows.
- **Steps bar** (to build): the Freelance path (quote → invoice → payment) and the Finishes stages, as real UI states, not a drawn diagram.
- **Facts bar, feature cards, privacy block, install steps** (to build): page sections for the Freelance app.

---

## 8. Where the tokens live

`nilo-freelance/css/app.css`, `nilo-cars/css/app.css`, `nilo-finishes/css/app.css`, `nilo-courses/css/app.css` each open with their own `:root`. `assets/theme/theme.css` holds the site palette. A change to the palette is four edits plus one, and until they are unified a new surface should copy the app it lives in rather than invent a sixth set.
