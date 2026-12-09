#!/usr/bin/env python3
"""Slice a story PDF into signed-only tile fragments and register the episode.

Tiles land in stories/p/<random dir>/ and are unreachable without a token minted by
functions/api/stories/session.js. Nothing else in the repo may reference that path.
"""
import argparse, glob, json, os, re, secrets, shutil, subprocess, sys, tempfile
from PIL import Image

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POOL = os.path.join(REPO, "stories", "p")
SESSION = os.path.join(REPO, "functions", "api", "stories", "session.js")
COLS, ROWS, QUALITY = 4, 4, 72


def pages_from_pdf(pdf, tmp):
    """Prefer the page images already embedded in the PDF: no re-encode, no rescale."""
    try:
        subprocess.run(["pdfimages", "-j", pdf, os.path.join(tmp, "im")],
                       check=True, capture_output=True)
        cand = [c for c in sorted(glob.glob(os.path.join(tmp, "im-*.jpg")))
                if Image.open(c).size[0] >= 640]
        if len(cand) >= 1:
            return cand
    except Exception:
        pass
    subprocess.run(["pdftoppm", "-jpeg", "-r", "150", "-jpegopt", "quality=95", pdf,
                    os.path.join(tmp, "pg")], check=True)
    return sorted(glob.glob(os.path.join(tmp, "pg-*.jpg")))


TARGET = (896, 1280)


def normalise(path):
    """Land every page on the same canvas without distorting the artwork."""
    im = Image.open(path).convert("RGB")
    if im.size == TARGET:
        return im
    tw, th = TARGET
    scale = tw / im.width
    w, h = tw, max(1, round(im.height * scale))
    im = im.resize((w, h), Image.LANCZOS)
    if h == th:
        return im
    out = Image.new("RGB", TARGET, (11, 18, 32))
    if h > th:
        out.paste(im.crop((0, (h - th) // 2, w, (h - th) // 2 + th)), (0, 0))
    else:
        out.paste(im, (0, (th - h) // 2))
    return out


def slice_page(im, outdir, page):
    w, h = im.size
    n = 0
    for r in range(ROWS):
        for c in range(COLS):
            x0, x1 = round(c * w / COLS), round((c + 1) * w / COLS)
            y0, y1 = round(r * h / ROWS), round((r + 1) * h / ROWS)
            out = os.path.join(outdir, "%d-%d-%d.webp" % (page, r, c))
            im.crop((x0, y0, x1, y1)).save(out, "WEBP", quality=QUALITY, method=6)
            n += os.path.getsize(out)
    return n


def register(ep, dirname, pages):
    """Add or replace one episode, keeping every other episode registered."""
    src = open(SESSION, encoding="utf-8").read()
    m = re.search(r"/\*EPISODES-START\*/\s*const EPISODES = (\{.*?\});\s*/\*EPISODES-END\*/", src, flags=re.S)
    current = {}
    if m:
        try:
            current = json.loads(m.group(1))
        except Exception:
            current = {}
    current[ep] = {"dir": dirname, "pages": pages, "cols": COLS, "rows": ROWS, "w": 896, "h": 1280}
    block = "/*EPISODES-START*/\nconst EPISODES = %s;\n/*EPISODES-END*/" % json.dumps(
        current, ensure_ascii=False, sort_keys=True).replace("\n", "")
    out = re.sub(r"/\*EPISODES-START\*/.*?/\*EPISODES-END\*/", lambda _: block, src, flags=re.S)
    open(SESSION, "w", encoding="utf-8").write(out)
    return sorted(current)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--pdf")
    ap.add_argument("--images")
    ap.add_argument("--ep", required=True)
    ap.add_argument("--keep", action="store_true", help="keep existing tile directories")
    args = ap.parse_args()

    tmp = tempfile.mkdtemp()
    if args.pdf:
        paths = pages_from_pdf(args.pdf, tmp)
    elif args.images:
        paths = [p for p in args.images.split(",") if p]
    else:
        sys.exit("need --pdf or --images")
    if not paths:
        sys.exit("no pages found")

    dirname = secrets.token_hex(8)
    outdir = os.path.join(POOL, dirname)
    os.makedirs(outdir, exist_ok=True)
    total = 0
    for i, p in enumerate(paths, 1):
        total += slice_page(normalise(p), outdir, i)
    if not args.keep:
        for d in os.listdir(POOL):
            full = os.path.join(POOL, d)
            if os.path.isdir(full) and d != dirname:
                shutil.rmtree(full)
    register(args.ep, dirname, len(paths))
    print(json.dumps({"ep": args.ep, "dir": dirname, "pages": len(paths),
                      "tiles": len(paths) * COLS * ROWS, "bytes": total,
                      "kb_per_page": round(total / len(paths) / 1024)}, ensure_ascii=False))
    shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
