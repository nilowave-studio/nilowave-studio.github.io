/* The Arabic README is the same working notes as README.md. Static hosting would serve it,
   so this path answers 404 and nothing else changes. */
export async function onRequest() {
  return new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
  });
}
