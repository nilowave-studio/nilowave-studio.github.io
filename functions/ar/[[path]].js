/* Everything under /ar/ answers in Arabic, including the 404: the static host only
   has one 404.html and it is English, so a missing Arabic path used to come back
   with lang="en" and English words. This serves the Arabic 404 instead, and keeps
   the ?lang=en hand-off to the English home. Every real page passes straight through. */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const p = url.pathname;
  const lang = (url.searchParams.get('lang') || '').toLowerCase();
  if (lang === 'en' && (p === '/ar' || p === '/ar/')) {
    url.pathname = '/';
    url.searchParams.delete('lang');
    return Response.redirect(url.toString(), 302);
  }
  const res = await context.next();
  if (res.status === 404) {
    const page = await context.env.ASSETS.fetch(new URL('/ar/404.html', url.origin));
    if (page.ok) {
      return new Response(page.body, {
        status: 404,
        headers: { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex' },
      });
    }
  }
  return res;
}
