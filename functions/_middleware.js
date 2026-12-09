/* Every story page fragment lives under /stories/p/ and is reachable only with a
   short-lived signature minted by /api/stories/session. No signature, no bytes. */
const FALLBACK = "a3a23626318618e5d9e36e1b8c7a565ad044307d2e673942";

async function sig(dir, exp, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const out = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(dir + "|" + exp));
  return [...new Uint8Array(out)].map(function (b) { return b.toString(16).padStart(2, "0"); }).join("");
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (!url.pathname.startsWith("/stories/p/")) return context.next();

  const dir = url.pathname.split("/")[3] || "";
  const e = url.searchParams.get("e") || "";
  const t = (url.searchParams.get("t") || "").toLowerCase();
  const secret = (context.env && context.env.STORIES_SECRET) || FALLBACK;
  let ok = false;
  if (dir && /^[0-9]{1,12}$/.test(e) && /^[0-9a-f]{64}$/.test(t)) {
    if (Number(e) > Math.floor(Date.now() / 1000)) {
      ok = (await sig(dir, String(Number(e)), secret)) === t;
    }
  }
  if (!ok) {
    return new Response("403 Forbidden", {
      status: 403,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "cache-control": "no-store",
        "x-robots-tag": "noindex, nofollow"
      }
    });
  }
  const res = await context.next();
  const h = new Headers(res.headers);
  h.set("cache-control", "private, max-age=30");
  h.set("x-robots-tag", "noindex, nofollow");
  return new Response(res.body, { status: res.status, headers: h });
}
