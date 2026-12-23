import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { authorizeDripTrigger } from '../workers/drip-sender/auth.ts';

describe('drip-sender HTTP auth', () => {
  it('fails closed with 401 when the trigger secret is unset', async () => {
    const request = new Request('https://example.workers.dev/?test=true');
    const response = authorizeDripTrigger(request, undefined);
    assert.ok(response);
    assert.equal(response.status, 401);
  });

  it('rejects missing or invalid bearer tokens', async () => {
    const missing = authorizeDripTrigger(new Request('https://example.workers.dev'), 'super-secret');
    assert.equal(missing?.status, 401);

    const wrong = authorizeDripTrigger(
      new Request('https://example.workers.dev', {
        headers: { Authorization: 'Bearer nope' },
      }),
      'super-secret'
    );
    assert.equal(wrong?.status, 401);
  });

  it('allows a matching bearer token', () => {
    const response = authorizeDripTrigger(
      new Request('https://example.workers.dev', {
        headers: { Authorization: 'Bearer super-secret' },
      }),
      'super-secret'
    );
    assert.equal(response, null);
  });
});
