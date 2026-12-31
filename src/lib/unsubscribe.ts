import { escapeHtml } from './html.ts';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function isValidEmail(value: string): boolean {
  return value.length > 0 && value.length <= MAX_EMAIL_LENGTH && EMAIL_PATTERN.test(value);
}

export function decodeEmailParam(encoded: string): string | null {
  try {
    const decoded = atob(encoded);
    const email = normalizeEmail(decoded);
    return isValidEmail(email) ? email : null;
  } catch {
    return null;
  }
}

function bytesToHex(bytes: ArrayBuffer): string {
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

export async function signUnsubscribeEmail(email: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    new TextEncoder().encode(normalizeEmail(email))
  );
  return bytesToHex(signature);
}

export interface UnsubscribeSignaturePolicy {
  requireSignature?: boolean;
  cutoffIso?: string;
  now?: Date;
}

export function shouldRequireUnsubscribeSignature(
  secret: string | undefined,
  policy: UnsubscribeSignaturePolicy = {}
): boolean {
  if (!secret) return false;
  if (policy.requireSignature) return true;
  if (policy.cutoffIso) {
    const cutoff = Date.parse(policy.cutoffIso);
    const now = policy.now ?? new Date();
    if (!Number.isNaN(cutoff) && now.getTime() >= cutoff) return true;
  }
  return false;
}

export async function verifyUnsubscribeSignature(
  email: string,
  signature: string | null,
  secret: string | undefined,
  policy: UnsubscribeSignaturePolicy = {}
): Promise<boolean> {
  if (!secret) {
    // Secret is not configured yet: rely on POST confirmation for CSRF/scanner protection.
    return true;
  }

  const provided = signature?.trim() ?? '';
  if (provided) {
    // A non-empty `s` must match the HMAC. Never fall back to unsigned handling
    // when a caller supplies a signature that does not verify.
    const expected = await signUnsubscribeEmail(email, secret);
    return timingSafeEqualHex(expected, provided.toLowerCase());
  }

  // Grace window: unsigned links from already-sent drip emails still work after
  // the user confirms. Once UNSUBSCRIBE_SECRET is set, flip
  // UNSUBSCRIBE_REQUIRE_SIGNATURE=true or set UNSUBSCRIBE_CUTOFF_ISO so unsigned
  // links are rejected with no further code change.
  return !shouldRequireUnsubscribeSignature(secret, policy);
}

export async function buildUnsubscribeUrl(
  siteUrl: string,
  email: string,
  secret?: string
): Promise<string> {
  const encoded = btoa(normalizeEmail(email));
  const url = new URL('/api/unsubscribe', siteUrl);
  url.searchParams.set('e', encoded);
  if (secret) {
    url.searchParams.set('s', await signUnsubscribeEmail(email, secret));
  }
  return url.toString();
}

type PageKind = 'confirm' | 'success' | 'error';

export function renderUnsubscribePage(options: {
  kind: PageKind;
  email?: string;
  encodedEmail?: string;
  signature?: string | null;
  message?: string;
}): string {
  const email = options.email ? escapeHtml(options.email) : '';
  const encodedEmail = options.encodedEmail ? escapeHtml(options.encodedEmail) : '';
  const signature = options.signature ? escapeHtml(options.signature) : '';
  const message = options.message ? escapeHtml(options.message) : '';

  let body: string;
  if (options.kind === 'success') {
    body = `<h1>You've been unsubscribed</h1>
           <p>${email} has been removed from our mailing list. We're sorry to see you go.</p>`;
  } else if (options.kind === 'confirm') {
    body = `<h1>Unsubscribe</h1>
           <p>Confirm that you want to remove ${email} from the Best US National Parks mailing list.</p>
           <form method="POST" action="/api/unsubscribe">
             <input type="hidden" name="e" value="${encodedEmail}" />
             ${signature ? `<input type="hidden" name="s" value="${signature}" />` : ''}
             <button type="submit">Confirm unsubscribe</button>
           </form>`;
  } else {
    body = `<h1>Something went wrong</h1>
           <p>${message || 'Invalid unsubscribe link.'}</p>`;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${options.kind === 'success' ? 'Unsubscribed' : options.kind === 'confirm' ? 'Unsubscribe' : 'Error'} | Best US National Parks</title>
  <style>
    body { margin: 0; padding: 0; background: #f7f5f2; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    .wrap { max-width: 480px; margin: 80px auto; text-align: center; padding: 0 20px; }
    .card { background: #fff; border-radius: 12px; padding: 40px 32px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    h1 { color: #1E4D2B; font-size: 24px; margin: 0 0 12px; }
    p { color: #555; font-size: 16px; line-height: 1.5; margin: 0 0 24px; }
    a, button { display: inline-block; background: #1E4D2B; color: #fff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; border: 0; cursor: pointer; font-size: 16px; }
    a:hover, button:hover { background: #163d22; }
    form { margin: 0 0 24px; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="card">
      ${body}
      <a href="https://bestusnationalparks.com">Back to Best US National Parks</a>
    </div>
  </div>
</body>
</html>`;
}

export function htmlResponse(html: string, status: number): Response {
  return new Response(html, {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
