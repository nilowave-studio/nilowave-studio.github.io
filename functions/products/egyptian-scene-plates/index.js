// The product is not on Gumroad yet, so this page is built but not served.
// It has no real product link, and a buy button that leads nowhere is worse than no page.
// Delete this file the moment the product exists and the page carries its own link.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  try {
    const page = await context.env.ASSETS.fetch(new URL('/404.html', url.origin));
    if (page.ok) {
      return new Response(page.body, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } });
    }
  } catch (e) {}
  return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
}
