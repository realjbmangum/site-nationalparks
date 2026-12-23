import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  isHoneypotTriggered,
  parseSubscribeEmail,
} from '../src/lib/subscribe-guard.ts';

describe('subscribe abuse protection', () => {
  it('accepts a normal email and rejects oversized or invalid values', () => {
    assert.equal(parseSubscribeEmail(' Reader@Example.com '), 'reader@example.com');
    assert.equal(parseSubscribeEmail('not-an-email'), null);
    assert.equal(parseSubscribeEmail(`${'a'.repeat(250)}@x.co`), null);
    assert.equal(parseSubscribeEmail(12), null);
  });

  it('treats a filled honeypot as abuse', () => {
    assert.equal(isHoneypotTriggered(''), false);
    assert.equal(isHoneypotTriggered('https://spam.example'), true);
  });
});
