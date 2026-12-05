// Old links used ?lang=en on the Arabic page. Send them to the real English page with a 301.
// _redirects cannot match query strings on Cloudflare Pages, so this scoped function does it.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.searchParams.get('lang') === 'en') {
    return Response.redirect(url.origin + '/tools/egypt-map/en/' + url.hash, 301);
  }
  return context.next();
}
