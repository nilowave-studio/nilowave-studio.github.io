/* /nilo-freelance/CHANGELOG.md is the repo's own notes, not content. Static hosting would serve it,
   so this path answers 404 and nothing else changes. Same shape as functions/docs/[[path]].js. */
export async function onRequest() {
  return new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
  });
}
