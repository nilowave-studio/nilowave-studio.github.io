/* Test and build scripts are repo internals, not content. Static hosting would serve every file
   under this path, so all of it answers 404 and nothing else changes. */
export async function onRequest() {
  return new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
  });
}
