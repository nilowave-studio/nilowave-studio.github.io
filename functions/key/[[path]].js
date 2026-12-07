/* Source templates under /key/ are never served: the .src.html files are the
   working copies of a landing page, not pages. Static hosting would expose them,
   so this function answers 404 for them and lets every other /key/ path through. */
export async function onRequest(context) {
  const path = new URL(context.request.url).pathname;
  if (/\.src\.html?$/i.test(path)) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
    });
  }
  return context.next();
}
