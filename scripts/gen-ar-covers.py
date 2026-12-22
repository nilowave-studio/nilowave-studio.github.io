#!/usr/bin/env python3
"""Generate the Arabic cover plates for the Egyptian Stories series.

    python3 scripts/gen-ar-covers.py && open the printed URLs through a local server,
    screenshot each at 827x1170, and save the JPGs into preview/ar-stories/covers/.

Same composition as the English covers
Same composition as the English covers: cinematic art, navy panel, kicker,
title, subtitle, episode, rule, footer. Arabic type only."""
import pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'preview' / 'ar-stories' / '_build'
OUT.mkdir(exist_ok=True)

STORIES = [
    ('hatshepsut', 'حتشبسوت', 'رحلة إلى بونت', 'الحلقة الأولى'),
    ('ahhotep', 'إياح حتب', 'الملكة التي أمسكت مصر', 'الحلقة الثانية'),
    ('sinuhe', 'سنوهي', 'الرجل الذي عاد إلى بيته', 'الحلقة الثالثة'),
    ('khaemwaset', 'خعمواس', 'الأمير الذي قرأ الحجر', 'الحلقة الرابعة'),
    ('ahmose', 'أحمس بن إبانا', 'الجندي الذي نقَش حياته', 'الحلقة الخامسة'),
]

TPL = """<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8">
<style>
@font-face{{font-family:Amiri;src:url(/preview/ar-stories/fonts/amiri-arabic-400.woff2) format('woff2');font-weight:400;font-display:block}}
@font-face{{font-family:Amiri;src:url(/preview/ar-stories/fonts/amiri-arabic-700.woff2) format('woff2');font-weight:700;font-display:block}}
@font-face{{font-family:Cairo;src:url(/stories/fonts/cairo-arabic-400-normal.woff2) format('woff2');font-weight:400;font-display:block}}
@font-face{{font-family:Cairo;src:url(/stories/fonts/cairo-arabic-600-normal.woff2) format('woff2');font-weight:600;font-display:block}}
*{{margin:0;padding:0;box-sizing:border-box}}
html,body{{width:827px;height:1170px;overflow:hidden;background:#0B1220}}
.cover{{position:relative;width:827px;height:1170px;overflow:hidden}}
.art{{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 18%}}
.veil{{position:absolute;inset:0;background:linear-gradient(180deg,
  rgba(11,18,32,0) 0%, rgba(11,18,32,0) 52%, rgba(11,18,32,.72) 59%,
  rgba(11,18,32,.97) 64.5%, #0B1220 68%, #0B1220 100%)}}
.panel{{position:absolute;inset:auto 0 0 0;height:44%;padding:0 46px 40px;display:flex;flex-direction:column;justify-content:flex-end;transform:translateY(-46px)}}
.kicker{{font-family:Cairo;font-weight:600;font-size:12px;color:#C9A24B;opacity:.85;text-align:right;margin-bottom:26px}}
.title{{font-family:Amiri;font-weight:400;color:#C9A24B;line-height:.96;text-align:center;letter-spacing:0}}
.sub{{font-family:Amiri;font-weight:400;color:#EDE6D6;opacity:.94;text-align:center;margin-top:10px}}
.ep{{font-family:Cairo;font-weight:400;font-size:14px;color:#C9A24B;opacity:.8;text-align:left;margin-top:16px}}
.rule{{height:1px;background:#C9A24B;opacity:.28;margin:26px 0 16px}}
.foot{{display:flex;justify-content:space-between;font-family:Cairo;font-weight:600;font-size:11px;color:#EDE6D6;opacity:.62}}
</style></head><body>
<div class="cover">
  <img class="art" src="/stories/assets/covers/{slug}.jpg" alt="">
  <div class="veil"></div>
  <div class="panel">
    <p class="kicker">قصص مصرية · سلسلة من نايلو ويف</p>
    <p class="title" style="font-size:{tsize}px">{title}</p>
    <p class="sub" style="font-size:{ssize}px">{sub}</p>
    <p class="ep">{ep}</p>
    <div class="rule"></div>
    <p class="foot"><span>نايلو ويف</span><span>قصص مصرية</span></p>
  </div>
</div>
</body></html>"""

for slug, title, sub, ep in STORIES:
    n = len(title)
    tsize = 78 if n <= 7 else (64 if n <= 10 else 52)
    ssize = 30 if len(sub) <= 18 else 26
    (OUT / (slug + '.html')).write_text(
        TPL.format(slug=slug, title=html.escape(title), sub=html.escape(sub),
                   ep=html.escape(ep), tsize=tsize, ssize=ssize), encoding='utf-8')
print('wrote', len(STORIES), 'plates to', OUT)
for slug, *_ in STORIES:
    print('  /preview/ar-stories/_build/%s.html' % slug)
