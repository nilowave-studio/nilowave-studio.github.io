#!/usr/bin/env python3
"""Build the eight-scene icon page in both languages.

    python3 scripts/build-nile-icon.py

The copy lives here (approved wording, do not edit without the owner's word).
The drawings live in assets/nile-icon/art/scene-1.svg ... scene-8.svg and are
inlined so the scroll animation can reach their paths. A missing drawing leaves
the scene's text in place and keeps an empty, marked slot.
"""
import pathlib
import re
import sys
import xml.etree.ElementTree as ET

ROOT = pathlib.Path(__file__).resolve().parent.parent
ART = ROOT / 'assets' / 'nile-icon' / 'art'

SCENES = [
    ('The mark', 'The Nile never wrote a word. It drew a mark.', 'العلامة', 'النيل ما كتبش كلام. رسم علامة.'),
    ('Stone', 'Three lines on stone, and the river moved on.', 'الحجر', 'تلات خطوط على حجر، ومشي.'),
    ('Break', 'The stone broke. The line stayed.', 'الكسر', 'الحجر اتكسر. الخط فضل.'),
    ('Tools', 'Every generation brought its own tool: chisel, pen, paper.', 'الأدوات',
     'كل جيل جاب أداته: إزميل، قلم، ورق.'),
    ('Change', 'The tools change. The mark does not.', 'التبديل', 'الأدوات بتتبدل. العلامة لأ.'),
    ('Letter', 'Until the mark became a letter.', 'الحرف', 'لحد ما العلامة بقت حرف.'),
    ('Name', 'And the letter became our name.', 'الاسم', 'والحرف بقى اسمنا.'),
    ('Yours', 'And our name is in your hands, on the same line.', 'إيدك',
     'واسمنا في إيدك، على نفس الخط.'),
]

DRAWABLE = ('path', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'rect')


def _open_tag(svg):
    """The opening <svg ...> tag only, so size stripping cannot eat a shape's attrs."""
    m = re.match(r'<svg\b[^>]*>', svg)
    return m.group(0) if m else ''


def _attrs(tag):
    return dict(re.findall(r'([a-zA-Z:-]+)="([^"]*)"', tag))


def drop_noise(svg):
    """Remove full-bleed feTurbulence overlays: a 5% blend that repaints every
    scroll frame and reads as nothing on screen. Subject shapes are untouched."""
    vb = re.search(r'viewBox="([-\d.]+)[ ,]+([-\d.]+)[ ,]+([-\d.]+)[ ,]+([-\d.]+)"', svg)
    full_w, full_h = (vb.group(3), vb.group(4)) if vb else ('1200', '1200')
    noisy = []
    for m in re.finditer(r'<filter\b[^>]*id="([^"]+)"[^>]*>(.*?)</filter>', svg, re.S):
        if 'feTurbulence' in m.group(2):
            noisy.append(m.group(1))
    for fid in noisy:
        def drop(m):
            attrs = _attrs(m.group(0))
            w, h = attrs.get('width', ''), attrs.get('height', '')
            covers = w in ('100%', full_w) and h in ('100%', full_h)
            return '' if covers else m.group(0)
        svg = re.sub(r'<[a-zA-Z]+\b[^>]*filter="url\(#%s\)"[^>]*?/?>' % re.escape(fid), drop, svg)
    return svg


def namespace_ids(svg, idx):
    """Eight inlined drawings reuse ids (stone, water, soft...). Per-scene
    prefix keeps every url(#...) pointing inside its own drawing."""
    for gid in sorted(set(re.findall(r'\bid="([^"]+)"', svg)), key=len, reverse=True):
        new_id = 's%d-%s' % (idx, gid)
        svg = svg.replace('id="%s"' % gid, 'id="%s"' % new_id)
        svg = svg.replace('url(#%s)' % gid, 'url(#%s)' % new_id)
        svg = svg.replace('href="#%s"' % gid, 'href="#%s"' % new_id)
        svg = svg.replace("href='#%s'" % gid, "href='#%s'" % new_id)
        svg = svg.replace('xlink:href="#%s"' % gid, 'xlink:href="#%s"' % new_id)
    return svg


def normalise(svg, idx):
    """Make one supplied drawing ready to inline and to draw on scroll.

    Tolerates a different viewBox, missing width/height, fills only, <use> and
    xlink references, and any filter ids: only the size attributes on the
    opening tag are touched, and every id is namespaced.
    """
    svg = svg.strip()
    tag = _open_tag(svg)
    if not tag:
        raise ValueError('scene %d: no opening <svg> tag' % idx)
    svg = re.sub(r'\s(?:width|height)="[^"]*"', '', tag, count=2) + svg[len(tag):]
    svg = svg.replace('<svg', '<svg class="ni-draw"', 1)
    svg = drop_noise(svg)
    svg = namespace_ids(svg, idx)

    def shape(m):
        tag, attrs = m.group(1), m.group(2)
        close = attrs.rstrip().endswith('/')
        if close:
            attrs = attrs.rstrip()[:-1].rstrip()
        stroke = re.search(r'stroke="([^"]*)"', attrs)
        fill = re.search(r'fill="([^"]*)"', attrs)
        stroke_only = bool(stroke) and stroke.group(1) not in ('none', '') and (
            not fill or fill.group(1) == 'none')
        if 'pathLength' not in attrs:
            attrs += ' pathLength="1000"'
        if stroke_only:
            attrs += ' data-draw=""'
        return '<%s%s%s>' % (tag, attrs, '/' if close else '')

    for tag in DRAWABLE:
        svg = re.sub(r'<(%s)((?:\s[^>]*)?)/?>' % tag, shape, svg)
    try:
        ET.fromstring(svg.encode('utf-8'))
    except ET.ParseError as exc:
        raise SystemExit('scene %d: the supplied SVG does not parse (%s)' % (idx, exc))
    return svg


def art(i):
    f = ART / ('scene-%d.svg' % i)
    if not f.exists():
        return None
    return normalise(f.read_text(encoding='utf-8'), i)


def page(ar):
    lang = 'ar' if ar else 'en'
    rows = [(s[2], s[3]) if ar else (s[0], s[1]) for s in SCENES]
    dir_ = 'rtl' if ar else 'ltr'
    other = '/nile-icon/' if ar else '/ar/nile-icon/'
    title = 'العلامة — نايلو ويف' if ar else 'The mark — Nilowave'
    desc = ('قصة العلامة: من خط في الطين إلى اسم في إيدك.' if ar
            else 'The story of the mark: from a line in the silt to a name in your hands.')
    kick = 'العلامة' if ar else 'The mark'
    cue = 'انزل — المياه بتعلى' if ar else 'Scroll — the water rises'
    langlabel = 'English' if ar else 'العربية'
    src = ('<h2>من أين جاءت الأرقام</h2><ul>'
           '<li>الأنفاق الثلاثة وعمود التسع عشرة ذراعًا وعلامة الستة عشر: وصف مقياس الروضة في المصادر التاريخية.</li>'
           '<li>التاريخ والراعي، ٢٤٧ هـ / ٨٦١ م في عهد المتوكل: المصادر نفسها.</li></ul>' if ar else
           '<h2>Where the numbers come from</h2><ul>'
           '<li>The three tunnels, the nineteen-cubit column and the sixteenth mark: described in the historical accounts of the Roda nilometer.</li>'
           '<li>The date and the patron, 247 AH / 861 AD under Caliph al-Mutawakkil: the same accounts.</li></ul>')

    out = []
    for i, (k, line) in enumerate(rows, start=1):
        drawing = art(i)
        cls = 'ni-scene ni-scene--%d%s' % (i, '' if drawing else ' ni-scene--textonly')
        slot = ('<div class="ni-art">%s</div>' % drawing if drawing
                else '<div class="ni-art" data-art="scene-%d"></div>' % i)
        out.append(
            '<section class="%s"><div class="ni-scene-in">'
            '<div class="ni-text"><p class="ni-num">%02d</p><p class="ni-kicker">%s</p>'
            '<h2 class="ni-line">%s</h2></div>%s</div></section>' % (cls, i, k, line, slot))

    return '''<!DOCTYPE html>
<html lang="%s" dir="%s">
<head>
<meta charset="UTF-8">
<meta name="robots" content="noindex,nofollow">
<meta name="build" content="pending">
<link rel="preload" href="/assets/fonts/cormorantgaramond-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>%s</title>
<meta name="description" content="%s">
<link rel="alternate" hreflang="en" href="/nile-icon/">
<link rel="alternate" hreflang="ar" href="/ar/nile-icon/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nilowave">
<meta property="og:title" content="%s">
<meta property="og:description" content="%s">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/assets/fonts/fonts.css">
<link rel="stylesheet" href="/assets/nile-icon/nile-icon.css?v=3">
</head>
<body>
<header class="ni-top">
  <a class="ni-brand" href="/"><svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="20" r="9" fill="#c9a24b"/><path d="M4 34c5-6 9-6 14 0s9 6 14 0 9-6 12 0" stroke="#3f7d8c" stroke-width="3" stroke-linecap="round"/><path d="M4 41c5-6 9-6 14 0s9 6 14 0 9-6 12 0" stroke="#c9a24b" stroke-width="3" stroke-linecap="round" opacity=".65"/></svg> Nilowave</a>
  <a class="ni-lang" href="%s">%s</a>
</header>
<main>
<section class="ni-hero">
  <div class="ni-hero-in">
    <p class="ni-kicker">%s</p>
    <h1 class="ni-hero-line">%s</h1>
    <p class="ni-cue"><i aria-hidden="true"></i>%s</p>
  </div>
</section>
%s
<section class="ni-src"><div class="ni-src-in">%s</div></section>
</main>
</body>
</html>
''' % (lang, dir_, title, desc, title, desc, other, langlabel, kick, rows[0][1], cue,
       '\n'.join(out), src)


def main():
    missing = [i for i in range(1, 9) if not (ART / ('scene-%d.svg' % i)).exists()]
    for rel, ar in (('nile-icon/index.html', False), ('ar/nile-icon/index.html', True)):
        p = ROOT / rel
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(page(ar), encoding='utf-8')
    for rel in ('nile-icon/index.html', 'ar/nile-icon/index.html'):
        html = (ROOT / rel).read_text(encoding='utf-8')
        bad = re.findall(r'/>[\s]*[A-Za-z-]+=', html)
        assert not bad, 'malformed self-closing tag in %s: %s' % (rel, bad[:3])
        assert html.count('class="ni-art" data-art') == 0, 'empty art slot in %s' % rel
        assert html.count('class="ni-draw"') == 8, rel
        assert html.count('pathLength="1000"') >= 8, rel
    print('built both pages; drawings missing for scenes: %s'
          % (', '.join(map(str, missing)) if missing else 'none'))
    return 0


if __name__ == '__main__':
    sys.exit(main())
