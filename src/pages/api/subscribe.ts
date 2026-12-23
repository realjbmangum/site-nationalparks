import type { APIRoute } from 'astro';
import { addNewsletterSubscriber } from '../../lib/db';
import {
  getTurnstileToken,
  isHoneypotTriggered,
  MAX_SUBSCRIBE_BODY_BYTES,
  parseSubscribeEmail,
  verifyTurnstileToken,
  type SubscribePayload,
} from '../../lib/subscribe-guard';
import { buildUnsubscribeUrl } from '../../lib/unsubscribe';

const FROM_EMAIL = 'hello@bestusnationalparks.com';
const FROM_NAME = 'Best US National Parks';
const SITE_URL = 'https://bestusnationalparks.com';

const GENERIC_SUCCESS = { success: true };

async function sendWelcomeEmail(
  db: D1Database,
  email: string,
  apiKey: string,
  unsubscribeSecret?: string
): Promise<void> {
  const emailData = await db
    .prepare('SELECT subject, html FROM drip_emails WHERE position = 1')
    .first<{ subject: string; html: string }>();

  if (!emailData) return;

  const unsubscribeUrl = await buildUnsubscribeUrl(SITE_URL, email, unsubscribeSecret);
  const personalizedHtml = emailData.html
    .replace(/\{\{UNSUBSCRIBE_URL\}\}/g, unsubscribeUrl)
    .replace(/\{\{EMAIL_NUMBER\}\}/g, '1');

  const payload: Record<string, unknown> = {
    personalizations: [{ to: [{ email }] }],
    from: { email: FROM_EMAIL, name: FROM_NAME },
    subject: emailData.subject,
    content: [{ type: 'text/html', value: personalizedHtml }],
  };

  // One-click POST unsubscribe is only safe on HMAC-signed links.
  if (unsubscribeSecret) {
    payload.headers = {
      'List-Unsubscribe': `<${unsubscribeUrl}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    };
  }

  await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  await db
    .prepare('UPDATE newsletter_subscribers SET drip_position = 1 WHERE email = ?')
    .bind(email)
    .run();
}

export const POST: APIRoute = async ({ request, locals }) => {
  const headers = {
    'Content-Type': 'application/json',
  };

  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_SUBSCRIBE_BODY_BYTES) {
      return new Response(
        JSON.stringify({ success: false, error: 'Please enter a valid email address.' }),
        { status: 400, headers }
      );
    }

    let body: SubscribePayload;
    try {
      body = JSON.parse(rawBody) as SubscribePayload;
    } catch {
      return new Response(
        JSON.stringify({ success: false, error: 'Please enter a valid email address.' }),
        { status: 400, headers }
      );
    }

    // Bots that fill hidden fields get a fake success and no email is sent.
    if (isHoneypotTriggered(body.company_website)) {
      return new Response(JSON.stringify(GENERIC_SUCCESS), { status: 200, headers });
    }

    const email = parseSubscribeEmail(body.email);
    if (!email) {
      return new Response(
        JSON.stringify({ success: false, error: 'Please enter a valid email address.' }),
        { status: 400, headers }
      );
    }

    const turnstileSecret = locals.runtime.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret) {
      const token = getTurnstileToken(body);
      const remoteIp = request.headers.get('CF-Connecting-IP');
      const verified = token ? await verifyTurnstileToken(turnstileSecret, token, remoteIp) : false;
      if (!verified) {
        return new Response(
          JSON.stringify({ success: false, error: 'Please complete the verification challenge and try again.' }),
          { status: 400, headers }
        );
      }
    } else if (!import.meta.env.DEV) {
      // Fail closed outside local development when the secret is missing.
      return new Response(
        JSON.stringify({ success: false, error: 'Please complete the verification challenge and try again.' }),
        { status: 503, headers }
      );
    }

    const db = locals.runtime.env.DB;
    const result = await addNewsletterSubscriber(db, email, 'homepage-checklist');

    if (!result.success) {
      return new Response(
        JSON.stringify({ success: false, error: result.error || 'Failed to subscribe.' }),
        { status: 500, headers }
      );
    }

    // Send the welcome email after the response so new and existing
    // subscribers share the same request latency.
    if (!result.alreadySubscribed && !result.reactivated) {
      const apiKey = locals.runtime.env.SENDGRID_API_KEY;
      if (apiKey) {
        const task = sendWelcomeEmail(
          db,
          email,
          apiKey,
          locals.runtime.env.UNSUBSCRIBE_SECRET
        ).catch(() => {
          console.error('Failed to send welcome email');
        });
        const waitUntil = locals.runtime.ctx?.waitUntil?.bind(locals.runtime.ctx);
        if (waitUntil) waitUntil(task);
        else await task;
      }
    }

    return new Response(JSON.stringify(GENERIC_SUCCESS), { status: 200, headers });
  } catch {
    return new Response(
      JSON.stringify({ success: false, error: 'Something went wrong. Please try again.' }),
      { status: 500, headers }
    );
  }
};
