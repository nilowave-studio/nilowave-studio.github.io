/* Hands the reader one episode's tile directory and the per-session watermark
   identity the canvas paints over the page. The tiles are public static files, so
   there is nothing to sign: no secret, no token, nothing to configure. */
const TTL = 300;

/*EPISODES-START*/
const EPISODES = {"ahhotep": {"cols": 4, "dir": "5fed26dfa262ad8a", "h": 1280, "pages": 12, "rows": 4, "w": 896}, "ahmose": {"cols": 4, "dir": "ff80f639946a0ff9", "h": 1280, "pages": 12, "rows": 4, "w": 896}, "hatshepsut": {"cols": 4, "dir": "915aaafc41f7ba51", "h": 1280, "pages": 12, "rows": 4, "w": 896}, "hatshepsut-punt": {"cols": 4, "dir": "a9b4db497cdbc5ed", "h": 1280, "pages": 3, "rows": 4, "w": 896}, "khaemwaset": {"cols": 4, "dir": "18913a19f12467ed", "h": 1280, "pages": 12, "rows": 4, "w": 896}, "sinuhe": {"cols": 4, "dir": "4d195eabb2226ced", "h": 1280, "pages": 12, "rows": 4, "w": 896}};
/*EPISODES-END*/

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow"
    }
  });
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const ep = url.searchParams.get("ep") || "";
  const rec = EPISODES[ep];
  if (!rec) return json({ error: "unknown episode" }, 404);

  const exp = Math.floor(Date.now() / 1000) + TTL;
  const sid = [...crypto.getRandomValues(new Uint8Array(4))]
    .map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit", hour12: false
  }).format(new Date());

  return json({
    ep: ep,
    dir: rec.dir,
    prefix: "/stories/p/" + rec.dir,
    pages: rec.pages,
    cols: rec.cols,
    rows: rec.rows,
    w: rec.w,
    h: rec.h,
    exp: exp,
    sid: sid,
    clock: clock
  }, 200);
}
