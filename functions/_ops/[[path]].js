/* Internal ops docs under /_ops/ are not part of the public site: answer 404 and serve nothing. */
export function onRequest() {
  return new Response('Not found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
}
