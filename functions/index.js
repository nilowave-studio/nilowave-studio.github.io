/* The site's languages are paths (/ is English, /ar/ is Arabic), not a query
   parameter. A reader who arrives with ?lang=ar on the English home, or ?lang=en
   on the Arabic one, was getting the page in the wrong language and nothing else.
   This sends them to the page in the language they asked for with a real 302, so
   both a browser and a crawler see Arabic bytes. Every other request to / is
   served exactly as before. */
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const lang = (url.searchParams.get('lang') || '').toLowerCase();
  const p = url.pathname;
  let to = null;
  if (lang === 'ar' && (p === '/' || p === '/index.html')) to = '/ar/';
  else if (lang === 'en' && (p === '/ar/' || p === '/ar/index.html')) to = '/';
  if (to) {
    url.pathname = to;
    url.searchParams.delete('lang');
    return Response.redirect(url.toString(), 302);
  }
  return context.next();
}
