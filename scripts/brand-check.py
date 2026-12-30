#!/usr/bin/env python3
"""A page in this tree must be a Nilowave page, not another brand's page wearing our domain.

The address check catches another brand's email. It does not catch another brand's *page*: a
NERIVERSE preview with no email on it passed clean and sat on nilowave.pages.dev for weeks.

The rule is deliberately narrow. What makes a page another brand's page is the field a visitor
and a crawler read as the identity of the page:

  <title>            · <h1>            · og:site_name / application-name
  the canonical host · the first <h2>   (only when it repeats the foreign brand)

A sentence in the body that *mentions* another project is not a brand signal and does not fail —
plenty of honest copy names a sister project. Only the identity fields count.

Run: python3 scripts/brand-check.py            # the whole tree
     python3 scripts/brand-check.py --list     # every page and the brand field it declares
Exits 1 on any page whose identity is a foreign brand.
"""
import os
import re
import sys

OWN_BRAND = "nilowave"
OWN_HOST = "nilowave.pages.dev"
FOREIGN = ["neriverse", "neri"]

SKIP_DIRS = {".git", "node_modules", "vendor", "fonts"}
TITLE = re.compile(r"<title[^>]*>(.*?)</title>", re.S | re.I)
H1 = re.compile(r"<h1[^>]*>(.*?)</h1>", re.S | re.I)
H2_FIRST = re.compile(r"<h2[^>]*>(.*?)</h2>", re.S | re.I)
SITE_NAME = re.compile(r'<meta[^>]+(?:property="og:site_name"|name="application-name")[^>]+content="([^"]*)"', re.I)
CANONICAL = re.compile(r'<link[^>]+rel="canonical"[^>]+href="([^"]*)"', re.I)
TAG = re.compile(r"<[^>]+>")


def text_of(fragment):
    return " ".join(TAG.sub(" ", fragment).split())


def foreign_in(value):
    low = (value or "").lower()
    for brand in FOREIGN:
        if brand in low and OWN_BRAND not in low:
            return brand
    return None


REDIRECT = re.compile(r'<meta[^>]+http-equiv="refresh"', re.I)
NOINDEX = re.compile(r'<meta[^>]+name="robots"[^>]+content="[^"]*noindex', re.I)


def is_tombstone(html):
    """A tombstone is not a page: it is a redirect we are forced to keep at a removed path so
    the edge stops serving the old copy (MANDATORY RULE 1). It carries the other brand's name
    on purpose, and it is noindex, so it is exempt by construction rather than by exception."""
    return bool(REDIRECT.search(html) and NOINDEX.search(html))


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    list_all = "--list" in sys.argv
    findings = []
    pages = 0
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in sorted(filenames):
            if not name.lower().endswith((".html", ".htm")):
                continue
            path = os.path.join(dirpath, name)
            rel = os.path.relpath(path, root)
            try:
                html = open(path, encoding="utf-8", errors="ignore").read()
            except OSError:
                continue
            pages += 1

            if is_tombstone(html):
                continue

            fields = []
            m = TITLE.search(html)
            if m:
                fields.append(("title", text_of(m.group(1))))
            m = H1.search(html)
            if m:
                fields.append(("h1", text_of(m.group(1))))
            m = H2_FIRST.search(html)
            if m:
                fields.append(("first h2", text_of(m.group(1))))
            m = SITE_NAME.search(html)
            if m:
                fields.append(("site name", m.group(1).strip()))
            m = CANONICAL.search(html)
            if m:
                host = re.sub(r"^https?://", "", m.group(1)).split("/")[0].lower()
                if host and host != OWN_HOST and host not in ("localhost",):
                    fields.append(("canonical host", host))

            if list_all and fields:
                print(f"{rel}  ->  " + "; ".join(f"{k}: {v[:48]}" for k, v in fields))

            for field, value in fields:
                brand = foreign_in(value)
                if brand:
                    findings.append((rel, field, brand, value[:70]))

    if list_all:
        print()

    if not findings:
        print(f"brand check ok: {pages} pages, none of them identifies as another brand")
        return 0

    print(f"brand check FAILED: {len(findings)} brand field(s) that belong to another project")
    for rel, field, brand, value in findings:
        print(f"  {rel}")
        print(f"    {field}: {value}   [{brand}]")
    return 1


if __name__ == "__main__":
    sys.exit(main())
