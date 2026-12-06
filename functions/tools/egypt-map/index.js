// The Arabic map page moved to /ar/tools/egypt-map/. Old links (and old ?lang=en links) are sent on with a 301.
// _redirects cannot match query strings on Cloudflare Pages, so this scoped function does it.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.searchParams.get('lang') === 'en') {
    return Response.redirect(url.origin + '/tools/egypt-map/en/' + url.hash, 301);
  }
  return Response.redirect(url.origin + '/ar/tools/egypt-map/' + url.hash, 301);
}
