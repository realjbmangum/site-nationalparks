function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

function bytesToHex(bytes: ArrayBuffer): string {
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function signUnsubscribeEmail(email: string, secret: string): Promise<string> {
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
