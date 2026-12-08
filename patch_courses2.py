import re, io

# ---------- app.js: arrows as drawn SVG, lesson cards as paper cards ----------
p = 'nilo-courses/js/app.js'
s = open(p, encoding='utf-8').read()

ARROW = "'<span class=\"hx-arw\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 12H6M12 19l-7-7 7-7\"/></svg></span>'"
OUT = "'<span class=\"hx-arw\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" width=\"22\" height=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 17L17 7M9 7h8v8\"/></svg></span>'"

s = s.replace('\'<span class="hx-arw" aria-hidden="true">←</span>\'', ARROW)
s = s.replace('\'<span class="hx-arw" aria-hidden="true">↗</span>\'', OUT)

old_card = """      return '<a class="hx-l" href="#/course/' + c0.id + '/' + l.n + '"><img src="/assets/course/l' + l.n + '.jpg" width="1280" height="720" loading="lazy" alt="' + esc(l[L].title) + '">'
        + '<span><small>' + (A ? 'الدرس ' : 'LESSON ') + num(l.n) + ' · ' + l.dur + '</small><b>' + esc(l[L].title) + '</b></span></a>';"""
new_card = """      return '<a class="hx-l" href="#/course/' + c0.id + '/' + l.n + '">'
        + '<span class="hx-dur">' + l.dur + '</span>'
        + '<span class="hx-lk">' + (A ? 'الدرس' : 'Lesson') + '</span>'
        + '<span class="hx-num">' + (A ? num(l.n) : (l.n < 10 ? '0' + l.n : '' + l.n)) + '</span>'
        + '<b>' + esc(l[L].title) + '</b></a>';"""
assert old_card in s, 'card template not found'
s = s.replace(old_card, new_card)
assert 'hx-num' in s and 'stroke-width=\\"3\\"' in s
open(p, 'w', encoding='utf-8').write(s)
print('app.js patched: arrows + paper lesson cards')

# ---------- css: rewrite the lessons block ----------
p = 'nilo-courses/css/home-2026.css'
c = open(p, encoding='utf-8').read()
start = c.index('/* lessons */')
end = c.index('/* three actions, three widths */')
new_block = """/* lessons: cream paper cards, big number, no near-empty video stills */
.hx-sec-h{display:flex;align-items:baseline;justify-content:space-between;gap:20px;margin:56px 0 24px}
.hx-sec-h h2{font-family:'Cormorant Garamond',serif;font-weight:600;font-size:36px;color:#F3ECDC;margin:0}
[dir=rtl] .hx-sec-h h2{font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:700;font-size:26px}
.hx-more{color:var(--gold);text-decoration:none;font:600 14px/1 'IBM Plex Sans Arabic',sans-serif;border-bottom:3px solid var(--gold);padding-bottom:6px}
.hx-lessons{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.hx-l{display:block;text-decoration:none;color:#0B1220;background:#F3ECDC url(/assets/design/paper-fiber.png) center/260px repeat;border:3px solid var(--gold);padding:24px 24px 26px;position:relative}
.hx-l .hx-dur{position:absolute;top:20px;inset-inline-end:20px;background:#0B1220;color:#F3ECDC;font:600 12px/1 'IBM Plex Sans Arabic',sans-serif;padding:7px 10px;letter-spacing:.06em}
.hx-l .hx-lk{display:block;font:600 11px/1 'IBM Plex Sans Arabic',sans-serif;letter-spacing:.16em;color:#3F7D8C;margin-bottom:12px}
[dir=rtl] .hx-l .hx-lk{letter-spacing:0;font-size:12px}
.hx-l .hx-num{display:block;font-family:'Cormorant Garamond',serif;font-weight:600;font-size:64px;line-height:.9;color:#0B1220;margin-bottom:14px}
[dir=rtl] .hx-l .hx-num{font-family:'IBM Plex Sans Arabic',sans-serif;font-weight:700;font-size:50px}
.hx-l b{display:block;font:600 19px/1.5 'IBM Plex Sans Arabic',sans-serif;color:#0B1220;padding-top:14px;border-top:3px solid rgba(11,18,32,.22)}
.hx-l:hover{border-color:var(--teal,#3F7D8C)}
.hx-l:focus-visible{outline:3px solid #F3ECDC;outline-offset:3px}

"""
c = c[:start] + new_block + c[end:]
c = c.replace('.hx-arw{color:var(--gold);font-size:20px}', '.hx-arw{color:var(--gold);display:block}\n.hx-arw svg{display:block;width:22px;height:22px}')
open(p, 'w', encoding='utf-8').write(c)
print('css patched: lessons block + arrow svg', '.hx-num' in c)
