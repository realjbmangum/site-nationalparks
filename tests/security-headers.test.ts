import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CONTENT_SECURITY_POLICY, SECURITY_HEADERS } from '../src/lib/security-headers.ts';

describe('security headers', () => {
  it('keeps public/_headers aligned with the SSR header set', () => {
    const file = readFileSync(new URL('../public/_headers', import.meta.url), 'utf8');
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      assert.equal(file.includes(`${name}: ${value}`), true, `${name} missing from public/_headers`);
    }
    assert.equal(file.includes(CONTENT_SECURITY_POLICY), true);
    assert.equal(CONTENT_SECURITY_POLICY.includes('https://fundingchoicesmessages.google.com'), true);
  });
});
