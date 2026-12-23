import { isValidEmail, normalizeEmail } from './unsubscribe.ts';

export const HONEYPOT_FIELD = 'company_website';
export const MAX_EMAIL_LENGTH = 254;
export const MAX_SUBSCRIBE_BODY_BYTES = 4096;

export interface SubscribePayload {
  email?: unknown;
  company_website?: unknown;
  turnstileToken?: unknown;
  'cf-turnstile-response'?: unknown;
}

export function parseSubscribeEmail(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const email = normalizeEmail(value);
  if (email.length > MAX_EMAIL_LENGTH) return null;
  return isValidEmail(email) ? email : null;
}

export function isHoneypotTriggered(value: unknown): boolean {
  return typeof value === 'string' && value.trim().length > 0;
}

export function getTurnstileToken(payload: SubscribePayload): string | null {
  const token = payload.turnstileToken ?? payload['cf-turnstile-response'];
  return typeof token === 'string' && token.trim() ? token.trim() : null;
}

export async function verifyTurnstileToken(
  secret: string,
  token: string,
  remoteIp?: string | null
): Promise<boolean> {
  const body = new URLSearchParams();
  body.set('secret', secret);
  body.set('response', token);
  if (remoteIp) body.set('remoteip', remoteIp);

  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body,
  });

  if (!response.ok) return false;
  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}
