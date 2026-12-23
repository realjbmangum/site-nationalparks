/**
 * Drip Email Sender Worker
 *
 * Runs hourly via cron. For each active subscriber who hasn't finished the
 * 30-email drip, checks if it's time for their next email based on days
 * since signup. Sends via SendGrid Mail Send API and updates drip_position.
 *
 * Manual trigger: authenticated GET/POST with
 *   Authorization: Bearer $DRIP_TRIGGER_SECRET
 * Pass ?test=true to do a dry run (logs but doesn't send).
 *
 * The HTTP handler fails closed with 401 when DRIP_TRIGGER_SECRET is unset
 * or the Authorization header is missing/invalid. Cron continues to work
 * without that secret.
 */

import { authorizeDripTrigger } from './auth';
import { buildUnsubscribeUrl } from './unsubscribe-url';

interface Env {
  DB: D1Database;
  SENDGRID_API_KEY: string;
  DRIP_TRIGGER_SECRET?: string;
  UNSUBSCRIBE_SECRET?: string;
}

interface Subscriber {
  id: number;
  email: string;
  drip_position: number;
  subscribed_at: string;
}

interface DripEmail {
  position: number;
  subject: string;
  html: string;
}

// Day offset from subscription date for each email
const DRIP_SCHEDULE: Record<number, number> = {
  1: 0, 2: 7, 3: 14, 4: 21, 5: 28, 6: 35, 7: 42, 8: 49, 9: 56, 10: 63,
  11: 70, 12: 77, 13: 84, 14: 91, 15: 98, 16: 105, 17: 112, 18: 119, 19: 126, 20: 133,
  21: 140, 22: 147, 23: 154, 24: 161, 25: 168, 26: 175, 27: 182, 28: 189, 29: 196, 30: 203,
};

const FROM_EMAIL = 'hello@bestusnationalparks.com';
const FROM_NAME = 'Best US National Parks';
const SITE_URL = 'https://bestusnationalparks.com';

export default {
  async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(processDrip(env, false));
  },

  async fetch(request: Request, env: Env): Promise<Response> {
    const unauthorized = authorizeDripTrigger(request, env.DRIP_TRIGGER_SECRET);
    if (unauthorized) return unauthorized;

    const url = new URL(request.url);
    const testMode = url.searchParams.get('test') === 'true';

    const results = await processDrip(env, testMode);

    return new Response(JSON.stringify(results, null, 2), {
      headers: { 'Content-Type': 'application/json' },
    });
  },
};

async function processDrip(
  env: Env,
  testMode: boolean
): Promise<{ processed: number; sent: number; errors: string[] }> {
  const now = new Date();
  const errors: string[] = [];
  let sent = 0;

  // Get all active subscribers who haven't completed the drip
  const { results: subscribers } = await env.DB.prepare(
    `SELECT id, email, drip_position, subscribed_at
     FROM newsletter_subscribers
     WHERE status = 'active' AND (drip_position IS NULL OR drip_position < 30)
     ORDER BY subscribed_at ASC
     LIMIT 100`
  ).all<Subscriber>();

  if (!subscribers || subscribers.length === 0) {
    return { processed: 0, sent: 0, errors: [] };
  }

  for (const sub of subscribers) {
    const currentPosition = sub.drip_position ?? 0;
    const nextEmail = currentPosition + 1;
    const daysRequired = DRIP_SCHEDULE[nextEmail];

    if (daysRequired === undefined) continue;

    const subscribedAt = new Date(sub.subscribed_at);
    const daysSinceSignup = Math.floor(
      (now.getTime() - subscribedAt.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysSinceSignup < daysRequired) continue;

    // Fetch email template from D1
    const emailData = await env.DB.prepare(
      'SELECT subject, html FROM drip_emails WHERE position = ?'
    ).bind(nextEmail).first<DripEmail>();

    if (!emailData) {
      errors.push(`Missing drip_emails row for position ${nextEmail}`);
      continue;
    }

    // Personalize the email
    const unsubscribeUrl = await buildUnsubscribeUrl(SITE_URL, sub.email, env.UNSUBSCRIBE_SECRET);
    const personalizedHtml = emailData.html
      .replace(/\{\{UNSUBSCRIBE_URL\}\}/g, unsubscribeUrl)
      .replace(/\{\{EMAIL_NUMBER\}\}/g, String(nextEmail));

    if (testMode) {
      console.log(`[TEST] Would send email ${nextEmail} to subscriber ${sub.id} (day ${daysSinceSignup}/${daysRequired})`);
      sent++;
    } else {
      try {
        await sendEmail(
          env.SENDGRID_API_KEY,
          sub.email,
          emailData.subject,
          personalizedHtml,
          unsubscribeUrl,
          Boolean(env.UNSUBSCRIBE_SECRET)
        );

        await env.DB.prepare(
          'UPDATE newsletter_subscribers SET drip_position = ? WHERE id = ?'
        ).bind(nextEmail, sub.id).run();

        sent++;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        errors.push(`Failed to send email ${nextEmail} for subscriber ${sub.id}: ${msg}`);
      }
    }

    // Small delay between sends to respect SendGrid rate limits
    if (!testMode && sent > 0) {
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  return { processed: subscribers.length, sent, errors };
}

async function sendEmail(
  apiKey: string,
  to: string,
  subject: string,
  html: string,
  unsubscribeUrl: string,
  signed: boolean
): Promise<void> {
  const payload: Record<string, unknown> = {
    personalizations: [{ to: [{ email: to }] }],
    from: { email: FROM_EMAIL, name: FROM_NAME },
    subject,
    content: [{ type: 'text/html', value: html }],
  };

  // Advertise one-click unsubscribe only when the URL is HMAC-signed.
  if (signed) {
    payload.headers = {
      'List-Unsubscribe': `<${unsubscribeUrl}>`,
      'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
    };
  }

  const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`SendGrid ${response.status}: ${body}`);
  }
}
