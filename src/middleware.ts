import { defineMiddleware } from 'astro:middleware';
import { redirectTarget } from './lib/redirects';
import { applySecurityHeaders } from './lib/security-headers';

function redirect(location: string): Response {
  return new Response(null, {
    status: 301,
    headers: { Location: location },
  });
}

export const onRequest = defineMiddleware(async (context, next) => {
  const method = context.request.method;
  let response: Response;

  if (method !== 'GET' && method !== 'HEAD') {
    response = await next();
  } else {
    const target = redirectTarget(new URL(context.request.url));
    response = target ? redirect(target) : await next();
  }

  return applySecurityHeaders(response);
});
