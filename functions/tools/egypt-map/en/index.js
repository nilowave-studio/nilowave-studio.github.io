export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.searchParams.get('lang') === 'ar') {
    return Response.redirect(url.origin + '/ar/tools/egypt-map/', 301);
  }
  return context.next();
}
