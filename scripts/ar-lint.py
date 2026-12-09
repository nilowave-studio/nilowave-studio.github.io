#!/usr/bin/env python3
"""Arabic copy linter for nilowave pages.

Checks, per Arabic page under ar/:
  A) Latin digits in visible text where the house rule wants Arabic-Indic,
     except an allow-list of Latin-only contexts ($ prices, dimensions,
     formats, extensions, colour names, code).
  B) Banned terms that were replaced by the locked terminology.

Exit code 1 when anything is found. Usage: python3 scripts/ar-lint.py [--all]
"""
import glob, html, re, sys

ALLOWED_LATIN = [
    r'\$\s?\d[\d,.]*',              # $15, $24
    r'\d+\s?[×x]\s?\d+',            # 1080×1350
    r'\b(?:A[3-6]|B5|PDF|DOCX|XLSX|CSV|PNG|JPG|SVG|WAV|MP4|ZIP|W\d{2}|LUT|AI|PSD|HEX)\b',
    r'\.(?:cube|xlsx|docx|pdf|zip|mp4|png|jpg|svg|wav|py|md|js|json)\b',
    r'\b\d+:\d+(?::\d+)?\b',        # 16:9, 00:30
    r'\bNile Gold\b|\bDelta Teal\b|\bClean Bright\b|\bSoft Film\b|\bMoody Blue\b'
    r'|\bWarm Sunset\b|\bVivid Pop\b|\bFaded Matte\b|\bCool Day\b|\bDesert Dust\b'
    r'|\bNight Drive\b|\bMono Silver\b',
    r'\b(?:Gumroad|Payhip|Ko-fi|Notion|Excel|Google|ChatGPT|Claude|Gemini|PowerPoint|YouTube|Instagram|TikTok|Pinterest|LinkedIn|PayPal|InstaPay|Spotify|Amazon|Etsy|Fiverr|Upwork|Windows|Mac|iPhone|Android)\b',
    r'\bv?\d+\.\d+(?:\.\d+)?\b',    # version numbers
    r'\b\d{1,3}(?:,\d{3})+\b',     # thousands separators kept in code
    r'\b\d{3,5}\s?(?:بكسل|px|dpi)\b',  # pixel resolutions
    r'\b\d+\s?(?:كيلوبايت|ميجابايت|جيجابايت|ميجا|جيجا|كيلو)\b',  # file sizes
    r'©\s?\d{4}',                  # copyright year
]

BANNED = {
    'المستقل': 'الفريلانسر',
    'حقيبة ': 'حزمة ',
    'ما ستحصل عليه': 'ما بالداخل',
    'اعرف الحدود': 'اعرف قبل الشراء',
    'Skill (': 'ملف المهارة (',
}

TAG = re.compile(r'<[^>]+>')
SCRIPT = re.compile(r'(?is)<(script|style|svg)[^>]*>.*?</\1>')


def visible_text(path):
    s = open(path, encoding='utf-8').read()
    s = SCRIPT.sub(' ', s)
    s = re.sub(r'(?is)<(br|/p|/div|/li|/h[1-6]|/td|/tr|/section)>', '\n', s)
    s = TAG.sub(' ', s)
    return html.unescape(s)


def strip_allowed(line):
    for pat in ALLOWED_LATIN:
        line = re.sub(pat, ' ', line)
    return line


def main():
    pages = sorted(glob.glob('ar/**/*.html', recursive=True))
    issues = []
    for p in pages:
        for n, line in enumerate(visible_text(p).splitlines(), 1):
            text = line.strip()
            if not text:
                continue
            for term, fix in BANNED.items():
                if term in text:
                    issues.append((p, n, 'term', f'«{term.strip()}» → «{fix.strip()}»', text[:70]))
            rest = strip_allowed(text)
            for m in re.finditer(r"[0-9]+", rest):
                issues.append((p, n, 'digit', m.group(0), text[max(0, m.start() - 25):m.start() + 25]))
    for p, n, kind, what, ctx in issues:
        print(f'{p}:{n}: {kind}: {what}  …{ctx}…')
    print(f'\n{len(issues)} issues in {len(pages)} Arabic pages', file=sys.stderr)
    return 1 if issues else 0


if __name__ == '__main__':
    sys.exit(main())
