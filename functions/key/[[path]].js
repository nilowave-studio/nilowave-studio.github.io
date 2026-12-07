/* Source templates under /key/ are never served: the .src.html files are the
   working copies of a landing page, not pages. Static hosting would expose them,
   and it also resolves the extensionless /x.src form to /x.src.html, so both
   shapes are refused here. Every other /key/ path passes through. */
export async function onRequest(context) {
  const path = new URL(context.request.url).pathname;
  if (/\.src(\.html?)?$/i.test(path)) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" }
    });
  }
  return context.next();
}
