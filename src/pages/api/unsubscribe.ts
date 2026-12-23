import type { APIRoute } from 'astro';
import { unsubscribeEmail } from '../../lib/db';
import {
  decodeEmailParam,
  htmlResponse,
  renderUnsubscribePage,
  verifyUnsubscribeSignature,
} from '../../lib/unsubscribe';

async function readUnsubscribeParams(request: Request, url: URL): Promise<{
  encoded: string | null;
  signature: string | null;
}> {
  if (request.method === 'POST') {
    const contentType = request.headers.get('content-type') || '';
    if (contentType.includes('application/x-www-form-urlencoded') || contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      return {
        encoded: typeof form.get('e') === 'string' ? String(form.get('e')) : url.searchParams.get('e'),
        signature: typeof form.get('s') === 'string' ? String(form.get('s')) : url.searchParams.get('s'),
      };
    }
  }

  return {
    encoded: url.searchParams.get('e'),
    signature: url.searchParams.get('s'),
  };
}

function signaturePolicy(env: {
  UNSUBSCRIBE_REQUIRE_SIGNATURE?: string;
  UNSUBSCRIBE_CUTOFF_ISO?: string;
}) {
  const flag = env.UNSUBSCRIBE_REQUIRE_SIGNATURE?.trim().toLowerCase();
  return {
    requireSignature: flag === 'true' || flag === '1',
    cutoffIso: env.UNSUBSCRIBE_CUTOFF_ISO,
  };
}

async function resolveSubscriber(
  encoded: string | null,
  signature: string | null,
  secret: string | undefined,
  policy: { requireSignature?: boolean; cutoffIso?: string }
): Promise<{ email: string; encoded: string; signature: string | null } | Response> {
  if (!encoded) {
    return htmlResponse(renderUnsubscribePage({ kind: 'error', message: 'Invalid unsubscribe link.' }), 400);
  }

  const email = decodeEmailParam(encoded);
  if (!email) {
    return htmlResponse(renderUnsubscribePage({ kind: 'error', message: 'Invalid unsubscribe link.' }), 400);
  }

  const signatureOk = await verifyUnsubscribeSignature(email, signature, secret, policy);
  if (!signatureOk) {
    return htmlResponse(renderUnsubscribePage({ kind: 'error', message: 'Invalid unsubscribe link.' }), 400);
  }

  return { email, encoded, signature };
}

export const GET: APIRoute = async ({ request, url, locals }) => {
  const { encoded, signature } = await readUnsubscribeParams(request, url);
  const resolved = await resolveSubscriber(
    encoded,
    signature,
    locals.runtime.env.UNSUBSCRIBE_SECRET,
    signaturePolicy(locals.runtime.env)
  );
  if (resolved instanceof Response) return resolved;

  // GET never unsubscribes. Link scanners and prefetchers only see a confirmation form.
  return htmlResponse(
    renderUnsubscribePage({
      kind: 'confirm',
      email: resolved.email,
      encodedEmail: resolved.encoded,
      signature: resolved.signature,
    }),
    200
  );
};

export const POST: APIRoute = async ({ request, url, locals }) => {
  const { encoded, signature } = await readUnsubscribeParams(request, url);
  const resolved = await resolveSubscriber(
    encoded,
    signature,
    locals.runtime.env.UNSUBSCRIBE_SECRET,
    signaturePolicy(locals.runtime.env)
  );
  if (resolved instanceof Response) return resolved;

  const db = locals.runtime.env.DB;
  await unsubscribeEmail(db, resolved.email);

  return htmlResponse(
    renderUnsubscribePage({
      kind: 'success',
      email: resolved.email,
    }),
    200
  );
};
