export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.searchParams.get('lang') === 'en') {
    return Response.redirect(url.origin + '/tools/egypt-map/en/' + url.hash, 301);
  }
  return context.next();
}
