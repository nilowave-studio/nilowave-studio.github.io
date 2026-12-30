/* /nilo-finishes/package.json names the build and test scripts and the dev dependencies.
   It is repo tooling, not content, so the path answers 404 like the rest of the internals. */
export async function onRequest() {
  return new Response("Not found", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
  });
}
