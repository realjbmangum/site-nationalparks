/**
 * Security headers for HTML and API responses.
 *
 * Cloudflare Pages `_headers` only applies to static assets. This SSR site
 * also attaches the same headers from middleware so park pages and API
 * routes are covered.
 *
 * CSP allows the third parties the templates already load:
 * Google Fonts, GA4, AdSense, Mapbox, Open-Meteo, Web3Forms, R2 photos,
 * Unsplash, NPS images, Cloudflare Insights, and optional Turnstile.
 */

export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://pagead2.googlesyndication.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://www.googletagservices.com https://partner.googleadservices.com https://tpc.googlesyndication.com https://www.google.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://api.mapbox.com https://challenges.cloudflare.com https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://api.mapbox.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "img-src 'self' data: blob: https://pub-cfaf7e3298404fd39f70c949617f3932.r2.dev https://images.unsplash.com https://source.unsplash.com https://*.nps.gov https://www.nps.gov https://www.google-analytics.com https://www.googletagmanager.com https://*.googlesyndication.com https://*.google.com https://*.gstatic.com https://*.doubleclick.net https://*.googleadservices.com https://*.adtrafficquality.google https://*.mapbox.com https://api.mapbox.com",
  "connect-src 'self' https://api.open-meteo.com https://api.web3forms.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.googlesyndication.com https://*.doubleclick.net https://*.google.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://pagead2.googlesyndication.com https://api.mapbox.com https://*.tiles.mapbox.com https://events.mapbox.com https://*.mapbox.com https://challenges.cloudflare.com https://cloudflareinsights.com",
  "frame-src https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://www.google.com https://*.googlesyndication.com https://*.adtrafficquality.google https://fundingchoicesmessages.google.com https://challenges.cloudflare.com",
  "worker-src 'self' blob:",
  "child-src blob: https://challenges.cloudflare.com",
  "media-src 'self' blob:",
  'upgrade-insecure-requests',
].join('; ');

export const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(self), payment=()',
  'Content-Security-Policy': CONTENT_SECURITY_POLICY,
};

export function applySecurityHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!headers.has(name)) {
      headers.set(name, value);
    }
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
