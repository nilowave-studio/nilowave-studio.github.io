/* /scripts/ holds build and verification scripts, not content. Static hosting would serve it, so every
   path under it answers 404 and nothing else changes. */
export async function onRequest() {
  return new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
  });
}
