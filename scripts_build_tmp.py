# -*- coding: utf-8 -*-
import pathlib

EN = [
 ("The mark", "The Nile never wrote a word. It drew a mark."),
 ("Stone", "Three lines on stone, and the river moved on."),
 ("Break", "The stone broke. The line stayed."),
 ("Tools", "Every generation brought its own tool: chisel, pen, paper."),
 ("Change", "The tools change. The mark does not."),
 ("Letter", "Until the mark became a letter."),
 ("Name", "And the letter became our name."),
 ("Yours", "And our name is in your hands, on the same line."),
]
AR = [
 ("العلامة", "النيل ما كتبش كلام. رسم علامة."),
 ("الحجر", "تلات خطوط على حجر، ومشي."),
 ("الكسر", "الحجر اتكسr. الخط فضل."),
 ("الأدوات", "كل جيل جاب أداته: إزميل، قلم، ورق."),
 ("التبديل", "الأدوات بتتبدل. العلامة لأ."),
 ("الحرف", "لحد ما العلامة بقت حرف."),
 ("الاسم", "والحرف بقى اسمنا."),
 ("إيدك", "واسمنا في إيدك، على نفس الخط."),
]
AR[2] = ("الكسر", "الحجر اتكسر. الخط فضل.")

def fig(i):
    """Each scene gets its own abstract drawing. Strokes carry class 'd' so CSS can draw them on scroll."""
    if i == 0:
        return ('<svg class="ni-fig" viewBox="0 0 320 200" role="img" aria-label="A single gold mark on dark water">'
                '<path class="d w" d="M8 120c22-12 34-12 56 0s34 12 56 0 34-12 56 0 34 12 56 0 34-12 56 0"/>'
                '<path class="d w" d="M8 150c22-12 34-12 56 0s34 12 56 0 34-12 56 0 34 12 56 0 34-12 56 0"/>'
                '<path class="d g" d="M120 96h80"/></svg>')
    if i == 1:
        return ('<svg class="ni-fig" viewBox="0 0 320 200" role="img" aria-label="A stone slab cut with three lines">'
                '<rect class="d s" x="70" y="34" width="180" height="132" rx="4"/>'
                '<path class="d g" d="M96 70h128"/><path class="d g" d="M96 100h128"/><path class="d g" d="M96 130h128"/>'
                '<path class="d w" d="M8 176c22-10 34-10 56 0s34 10 56 0 34-10 56 0 34 10 56 0"/></svg>')
    if i == 2:
        return ('<svg class="ni-fig" viewBox="0 0 320 200" role="img" aria-label="A cracked stone with the line running through">'
                '<path class="d s" d="M70 34h180v132H70z"/>'
                '<path class="d k" d="M160 34l-14 42 22 26-18 34 16 30"/>'
                '<path class="d g" d="M96 100h128"/></svg>')
    if i == 3:
        return ('<svg class="ni-fig" viewBox="0 0 320 200" role="img" aria-label="A chisel, a pen and a sheet of paper drawing one line">'
                '<path class="d s" d="M46 40l34 54-16 10-34-54z"/><path class="d s" d="M100 120l40 22"/>'
                '<path class="d s" d="M150 42l10 92-18 4-10-92z"/>'
                '<path class="d s" d="M212 44h72v104h-72z"/>'
                '<path class="d g" d="M46 170h228"/></svg>')
    if i == 4:
        return ('<svg class="ni-fig" viewBox="0 0 320 200" role="img" aria-label="The tools fading, the mark holding">'
                '<path class="d s fade" d="M46 40l34 54-16 10-34-54z"/><path class="d s fade" d="M150 42l10 92-18 4-10-92z"/>'
                '<path class="d s fade" d="M212 44h72v104h-72z"/>'
                '<path class="d g hold" d="M96 168h128"/><circle class="d g hold" cx="160" cy="120" r="26"/></svg>')
    if i in (5, 6):
        return ''
    return ('<svg class="ni-fig" viewBox="0 0 320 200" role="img" aria-label="The mark and the line continuing">'
            '<circle class="d g" cx="160" cy="70" r="30"/>'
            '<path class="d w" d="M60 130c22-10 34-10 56 0s34 10 56 0 34-10 56 0"/>'
            '<path class="d g" d="M60 158h200"/></svg>')

def page(lang):
    ar = lang == 'ar'
    rows = AR if ar else EN
    dir_ = 'rtl' if ar else 'ltr'
    other = '/nile-icon/' if ar else '/ar/nile-icon/'
    title = 'العلامة — نايلو ويف' if ar else 'The mark — Nilowave'
    desc = ('قصة العلامة: من خط في الطين إلى اسم في إيدك.' if ar
            else 'The story of the mark: from a line in the silt to a name in your hands.')
    kick = 'العلامة' if ar else 'The mark'
    cue = 'انزل — المياه بتعلى' if ar else 'Scroll — the water rises'
    langlabel = 'English' if ar else 'العربية'
    scenes = []
    for i, (k, line) in enumerate(rows):
        art = fig(i)
        cls = 'ni-scene ni-scene--%d%s' % (i + 1, '' if art else ' ni-scene--textonly')
        slot = ('<div class="ni-art">%s</div>' % art) if art else ('<div class="ni-art" data-art="scene-%d"></div>' % (i + 1))
        scenes.append(
            f'<section class="{cls}">'
            f'<div class="ni-scene-in">'
            f'<div class="ni-text"><p class="ni-num">{i+1:02d}</p>'
            f'<p class="ni-kicker">{k}</p>'
            f'<h2 class="ni-line">{line}</h2></div>'
            f'{slot}'
            f'</div></section>')
    src = ('<section class="ni-src"><div class="ni-src-in">'
           + ('<h2>من أين جاءت الأرقام</h2><ul><li>الأنفاق الثلاثة وعمود التسع عشرة ذراعًا وعلامة الستة عشر: وصف مقياس الروضة في المصادر التاريخية.</li><li>التاريخ والراعي، ٢٤٧ هـ / ٨٦١ م في عهد المتوكل: المصادر نفسها.</li></ul>'
              if ar else
              '<h2>Where the numbers come from</h2><ul><li>The three tunnels, the nineteen-cubit column and the sixteenth mark: described in the historical accounts of the Roda nilometer.</li><li>The date and the patron, 247 AH / 861 AD under Caliph al-Mutawakkil: the same accounts.</li></ul>')
           + '</div></section>')
    return f'''<!DOCTYPE html>
<html lang="{lang}" dir="{dir_}">
<head>
<meta charset="UTF-8">
<meta name="robots" content="noindex,nofollow">
<meta name="build" content="pending">
<link rel="preload" href="/assets/fonts/cormorantgaramond-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="alternate" hreflang="en" href="/nile-icon/">
<link rel="alternate" hreflang="ar" href="/ar/nile-icon/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nilowave">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<link rel="stylesheet" href="/assets/nile-icon/nile-icon.css?v=2">
</head>
<body>
<header class="ni-top">
  <a class="ni-brand" href="/"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="20" r="9" fill="#c9a24b"/><path d="M4 34c5-6 9-6 14 0s9 6 14 0 9-6 12 0" stroke="#3f7d8c" stroke-width="3" stroke-linecap="round"/><path d="M4 41c5-6 9-6 14 0s9 6 14 0 9-6 12 0" stroke="#c9a24b" stroke-width="3" stroke-linecap="round" opacity=".65"/></svg> Nilowave</a>
  <a class="ni-lang" href="{other}">{langlabel}</a>
</header>
<main>
<section class="ni-hero">
  <div class="ni-hero-in">
    <p class="ni-kicker">{kick}</p>
    <h1 class="ni-hero-line">{rows[0][1]}</h1>
    <p class="ni-cue"><i aria-hidden="true"></i>{cue}</p>
  </div>
</section>
{''.join(scenes)}
{src}
</main>
</body>
</html>
'''

root = pathlib.Path('/tmp/ic')
(root / 'nile-icon').mkdir(parents=True, exist_ok=True)
(root / 'ar/nile-icon').mkdir(parents=True, exist_ok=True)
(root / 'nile-icon/index.html').write_text(page('en'), encoding='utf-8')
(root / 'ar/nile-icon/index.html').write_text(page('ar'), encoding='utf-8')
print('written', len(page('en')), len(page('ar')))
