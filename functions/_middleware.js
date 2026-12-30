/* One gate for every file that is repo plumbing rather than a page.
   Static hosting publishes the whole repository, so each of these used to answer 200:
   CI workflows, git hooks, dotfiles, build scripts, the unpublished content queue, the
   app's docs folder with its demo videos, and the og templates. None of it is content.
   /\.well-known/security.txt stays public on purpose: that file exists to be read. */
const BLOCK = [
  /^\/\.github\//,
  /^\/\.githooks\//,
  /^\/\.gitignore$/,
  /^\/\.assetsignore$/,
  /^\/\.nojekyll$/,
  /^\/content\//,
  /^\/docs\//,
  /^\/tools\/og\//,
  /^\/build\//,
  /^\/gate\.checks$/,
  /^\/README\.md$/,
  /^\/nilo-freelance\/docs\//,
  /^\/nilo-freelance\/tools\//,
  /^\/nilo-freelance\/\.gitignore$/,
  /^\/nilo-finishes\/docs\//,
  /^\/nilo-finishes\/tools\//,
  /\/README\.md$/,
  /\.mjs$/,
  /\.py$/,
  /\.sh$/,
];

export async function onRequest({ request, next }) {
  const path = new URL(request.url).pathname;
  if (BLOCK.some((rx) => rx.test(path))) {
    return new Response("Not found", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
    });
  }
  return next();
}
