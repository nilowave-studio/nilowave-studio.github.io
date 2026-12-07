# Page scripts: identical copies under different names

`assets/js/pages/` holds 115 files that are only 47 distinct bundles. The rest are
byte-identical copies under another page's name (20 copies of an empty `.1.js`,
18 of a `.2.js`, and so on).

**Left as it is on purpose.** A page loads about 2.3 KB from this folder, so the
copies cost nothing at runtime. The only real cost is that a reader moving
between pages re-downloads the same bytes under a new URL instead of hitting
cache, and that is not worth the risk: an attempted cleanup in December 2026
rewrote references by filename, cascaded into names like `ar-ar-catalog.1.js`,
and 404'd scripts on 50+ pages before it was reverted.

If it is ever redone: rewrite in a single pass keyed by file id, never by
filename, and assert that every `src` in every page resolves to a file on disk
before committing.
