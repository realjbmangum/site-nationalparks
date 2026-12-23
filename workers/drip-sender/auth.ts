/**
 * Authenticate manual HTTP triggers for the drip sender.
 * Fail closed: missing or invalid secrets never run a send pass.
 */

export function timingSafeEqualString(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  const length = Math.max(left.byteLength, right.byteLength);
  let mismatch = left.byteLength === right.byteLength ? 0 : 1;

  for (let i = 0; i < length; i++) {
    mismatch |= (left[i] ?? 0) ^ (right[i] ?? 0);
  }

  return mismatch === 0;
}

export function authorizeDripTrigger(
  request: Request,
  secret: string | undefined
): Response | null {
  if (!secret) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const header = request.headers.get('Authorization') ?? '';
  const expected = `Bearer ${secret}`;
  if (!timingSafeEqualString(header, expected)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  return null;
}
