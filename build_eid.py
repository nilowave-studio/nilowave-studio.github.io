# -*- coding: utf-8 -*-
import os, re, shutil

ROOT = '/tmp/nweid'
SLUG = 'eid-pack'
GUM = 'https://nilowave.gumroad.com/l/eid-pack'

EN_T = 'products/games-of-the-pharaohs/index.html'
AR_T = 'ar/products/games-of-the-pharaohs/index.html'

EN = {}
EN['title'] = 'The Eid Pack: 36 Print-Ready A4 Pages — Nilowave'
EN['desc'] = 'A complete Eid paper pack you print at home: greeting cards, paper lanterns, banners, star garlands, gift tags and inner messages. 36 A4 pages, navy, gold and cream.'
EN['h1'] = 'The Eid Pack: 36 Print-Ready A4 Pages'
EN['pline'] = 'A complete Eid paper pack you print at home, navy, gold and cream from the cover to the last page.'
EN['pinfo'] = '''    <div class="pinfo">
      <p class="kicker">Print</p>
      <h1 class="ptitle">The Eid Pack: 36 Print-Ready A4 Pages</h1>
      <div class="nv-pat" data-nv-pattern="The Eid Pack" aria-hidden="true"></div>
      <p class="pline">A complete Eid paper pack you print at home, navy, gold and cream from the cover to the last page.</p>
      <span class="pprice">$8</span>
      <a class="btn btn-gold buybtn" href="https://nilowave.gumroad.com/l/eid-pack" target="_blank" rel="noopener noreferrer">Buy on Gumroad</a>
      <p class="alsoon">More from Nilowave on <a href="https://payhip.com/Nilowave" target="_blank" rel="noopener noreferrer">Payhip</a> and <a href="https://ko-fi.com/nilowave" target="_blank" rel="noopener noreferrer">Ko-fi</a> (store home).</p>
      <div class="desc" dir="auto"><p>Print the sheets on A4, cut and fold, and the pack is ready to send. No app, no account, no resizing.</p>
<h2 class="dh">In the box (36 pages, A4)</h2>
<ul>
<li>Twelve greeting cards: six in Arabic and six in English, each A4 sheet folding to an A5 card</li>
<li>Ten paper lantern sheets in five designs, each one in colour and to colour</li>
<li>An «Eid Mubarak» banner and an «EID MUBARAK» banner</li>
<li>Twelve star garlands, in colour and to colour</li>
<li>Twelve gift tags on a single sheet</li>
<li>An inner-message sheet: twelve short messages to print on the back of a card</li>
<li>A print guide in Arabic and English</li>
</ul>
<h2 class="dh">What you need</h2>
<p>An A4 printer, paper of 80 gsm or heavier, and scissors. Everything prints at 100 percent, so nothing comes out small.</p>
<h2 class="dh">Format</h2>
<p>PDF, 36 pages, A4, vector. Arabic and English. Instant download, personal use.</p></div>
      <p class="guarantee">Instant download · Yours forever</p>'''

AR = {}
AR['title'] = 'هدية العيد: ٣٦ صفحة A4 جاهزة للطباعة — نايلو ويف'
AR['h1'] = 'هدية العيد: ٣٦ صفحة A4 جاهزة للطباعة'
AR['desc'] = 'حزمة العيد الورقية كاملة تطبعها في البيت: كروت معايدة، فوانيس ورقية، بانرات، شرائط نجوم، بطاقات هدايا ورسائل داخلية. ٣٦ صفحة A4، كحلي وذهبي وكريمي.'
AR['pinfo'] = '''    <div class="pinfo">
      <p class="kicker">طباعة</p>
      <h1 class="ptitle">هدية العيد: ٣٦ صفحة A4 جاهزة للطباعة</h1>
      <div class="nv-pat" data-nv-pattern="The Eid Pack" aria-hidden="true"></div>
      <p class="pline">حزمة عيد ورقية كاملة تطبعها في البيت، كحلي وذهبي وكريمي من الغلاف لآخر صفحة.</p>
      <span class="pprice">$8</span>
      <a class="btn btn-gold buybtn" href="https://nilowave.gumroad.com/l/eid-pack" target="_blank" rel="noopener noreferrer">اشترِ من Gumroad</a>
      <p class="alsoon">المزيد من نايلو ويف على <a href="https://payhip.com/Nilowave" target="_blank" rel="noopener noreferrer">Payhip</a> و<a href="https://ko-fi.com/nilowave" target="_blank" rel="noopener noreferrer">Ko-fi</a> (صفحة المتجر).</p>
      <div class="desc" dir="auto"><p>اطبع الأوراق على A4، قصّ واطوِ، والحزمة جاهزة للإهداء. بلا تطبيق ولا حساب ولا تصغير.</p>
<h2 class="dh">ما في الحزمة (٣٦ صفحة A4)</h2>
<ul>
<li>١٢ كارت معايدة: ٦ بالعربي و٦ بالإنجليزي، كل ورقة A4 تتطوى لكارت A5</li>
<li>١٠ أوراق فوانيس ورقية في ٥ تصاميم، كل تصميم ملوّن وللتلوين</li>
<li>بانر «عيد مبارك» وبانر «EID MUBARAK»</li>
<li>١٢ شريط نجوم، ملوّن وللتلوين</li>
<li>١٢ بطاقة هدايا على ورقة واحدة</li>
<li>ورقة رسائل داخلية: ١٢ رسالة قصيرة تطبعها على ظهر الكارت</li>
<li>دليل طباعة بالعربي والإنجليزي</li>
</ul>
<h2 class="dh">ما تحتاجه</h2>
<p>طابعة A4 وورق ٨٠ جرام أو أثقل ومقص. كل شيء يطبع ١٠٠٪ فلا يخرج صغيرًا.</p>
<h2 class="dh">الصيغة</h2>
<p>ملف PDF من ٣٦ صفحة بمقاس A4 متجه. بالعربية والإنجليزية. تحميل فوري، للاستخدام الشخصي.</p></div>
      <p class="guarantee">تحميل فوري · ملكك للأبد</p>'''


def fix(path, is_ar):
    s = open(path, encoding='utf-8').read()
    d = AR if is_ar else EN
    prefix = '/ar' if is_ar else ''
    # head
    s = s.replace('<title>Games of the Pharaohs: Four Egyptian Games — Nilowave</title>', '<title>%s</title>' % d['title'])
    s = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % d['desc'], s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % d['desc'], s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % d['title'], s, count=1)
    s = s.replace('products/games-of-the-pharaohs', 'products/' + SLUG)
    s = s.replace('/assets/covers/games-of-the-pharaohs.jpg', '/assets/covers/%s.jpg' % SLUG)
    # hero image 1280x720, share image 1200x630; the JSON-LD image stays on the 600x600 cover
    s = s.replace('<meta property="og:image" content="https://nilowave.pages.dev/assets/covers/%s.jpg">' % SLUG,
                  '<meta property="og:image" content="https://nilowave.pages.dev/assets/covers/%s-1200x630.png">\n'
                  '<meta property="og:image:width" content="1200">\n'
                  '<meta property="og:image:height" content="630">' % SLUG, 1)
    s = re.sub(r'(<img class="pimg1" src="/assets/covers/' + SLUG + r'\.jpg" alt="[^"]*" )width="600" height="600"',
               r'\1width="1280" height="720"', s, count=1)
    s = s.replace('<img class="pimg1" src="/assets/covers/' + SLUG + '.jpg"',
                  '<img class="pimg1" src="/assets/covers/' + SLUG + '-1280x720.png"', 1)
    s = s.replace('https://nilowave.gumroad.com/l/pharaohs-games', GUM)
    s = s.replace('Games of the Pharaohs: Four Ancient Egyptian Games to Print', d['h1'])
    s = s.replace('Four games the Egyptians played, rebuilt for a kitchen table. Print, cut and play in about ten minutes.', d['desc'])
    s = re.sub(r'"price": "9"', '"price": "8"', s)
    s = s.replace('"name": "Games",', '"name": "Print",')
    # body pinfo block
    start = s.find('<div class="pinfo">')
    end = s.find('<p class="guarantee">', start)
    end = s.find('</p>', end) + 4
    s = s[:start] + d['pinfo'] + s[end:]
    # nav lang link text stays; product image alt
    s = re.sub(r'alt="[^"]*cover"', 'alt="%s cover"' % d['h1'], s)
    return s


for tpl, out, is_ar in [(EN_T, 'products/%s/index.html' % SLUG, False), (AR_T, 'ar/products/%s/index.html' % SLUG, True)]:
    src = os.path.join(ROOT, tpl)
    dst = os.path.join(ROOT, out)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    s = fix(src, is_ar)
    open(dst, 'w', encoding='utf-8').write(s)
    print('wrote', out, len(s))
