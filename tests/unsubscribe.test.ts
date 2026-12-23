import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml } from '../src/lib/html.ts';
import {
  buildUnsubscribeUrl,
  decodeEmailParam,
  renderUnsubscribePage,
  signUnsubscribeEmail,
  verifyUnsubscribeSignature,
} from '../src/lib/unsubscribe.ts';

describe('unsubscribe HTML escaping', () => {
  it('escapes markup in email addresses and error messages', () => {
    const payload = '<img src=x onerror=alert(1)>@example.com';
    const html = renderUnsubscribePage({
      kind: 'success',
      email: payload,
    });

    assert.equal(html.includes(payload), false);
    assert.equal(html.includes('&lt;img src=x onerror=alert(1)&gt;@example.com'), true);
  });

  it('escapes hidden form values on the confirmation page', () => {
    const html = renderUnsubscribePage({
      kind: 'confirm',
      email: 'reader@example.com',
      encodedEmail: 'abc" onclick="alert(1)',
      signature: '"><script>alert(1)</script>',
    });

    assert.equal(html.includes('onclick="alert(1)'), false);
    assert.equal(html.includes('<script>alert(1)</script>'), false);
    assert.equal(html.includes('method="POST"'), true);
  });

  it('escapeHtml encodes the audit probe payload', () => {
    assert.equal(escapeHtml('<b>zz-audit-probe</b>'), '&lt;b&gt;zz-audit-probe&lt;/b&gt;');
  });
});

describe('unsubscribe tokens', () => {
  it('rejects decoded values that are not emails', () => {
    const encoded = btoa('<b>zz-audit-probe</b>');
    assert.equal(decodeEmailParam(encoded), null);
  });

  it('accepts a valid base64 email', () => {
    assert.equal(decodeEmailParam(btoa('Reader@Example.com')), 'reader@example.com');
  });

  it('signs and verifies HMAC tokens when a secret is configured', async () => {
    const secret = 'test-unsubscribe-secret';
    const email = 'reader@example.com';
    const signature = await signUnsubscribeEmail(email, secret);

    assert.equal(await verifyUnsubscribeSignature(email, signature, secret), true);
    assert.equal(await verifyUnsubscribeSignature(email, '00'.repeat(32), secret), false);
  });

  it('falls back to unsigned legacy links when the secret is unset or the signature is absent', async () => {
    assert.equal(await verifyUnsubscribeSignature('reader@example.com', null, undefined), true);
    assert.equal(await verifyUnsubscribeSignature('reader@example.com', null, 'configured-secret'), true);
  });

  it('rejects unsigned links when signature enforcement is turned on', async () => {
    const secret = 'configured-secret';
    assert.equal(
      await verifyUnsubscribeSignature('reader@example.com', null, secret, { requireSignature: true }),
      false
    );
    assert.equal(
      await verifyUnsubscribeSignature('reader@example.com', null, secret, {
        cutoffIso: '2020-01-01T00:00:00.000Z',
        now: new Date('2026-12-23T00:00:00.000Z'),
      }),
      false
    );
    assert.equal(
      await verifyUnsubscribeSignature('reader@example.com', null, secret, {
        cutoffIso: '2099-01-01T00:00:00.000Z',
        now: new Date('2026-12-23T00:00:00.000Z'),
      }),
      true
    );
  });

  it('rejects a non-empty signature that does not match the configured HMAC', async () => {
    const secret = 'configured-secret';
    assert.equal(await verifyUnsubscribeSignature('reader@example.com', 'deadbeef', secret), false);
    assert.equal(await verifyUnsubscribeSignature('reader@example.com', '00'.repeat(32), secret), false);
  });

  it('adds a signature to generated unsubscribe URLs when a secret is set', async () => {
    const url = await buildUnsubscribeUrl('https://bestusnationalparks.com', 'reader@example.com', 'secret');
    const parsed = new URL(url);
    assert.equal(parsed.searchParams.get('e'), btoa('reader@example.com'));
    assert.equal(Boolean(parsed.searchParams.get('s')), true);
  });
});
