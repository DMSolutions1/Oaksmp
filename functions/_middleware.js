export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname === 'oaksmpshop.pages.dev') {
    url.hostname = 'oaksmp.online';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
