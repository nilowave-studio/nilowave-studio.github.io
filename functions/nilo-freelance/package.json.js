/* Repo internals, not content. Static hosting would serve the file, so this path answers 404
   and nothing else changes. Nothing in the app, the manifest or the service worker reads it. */
export async function onRequest() {
  return new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
  });
}
