import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { getCachedNPSData } from '../src/lib/nps-cache.ts';

class MemoryKV {
  store = new Map<string, string>();

  async get<T>(key: string, type?: string): Promise<T | null> {
    const value = this.store.get(key);
    if (!value) return null;
    return type === 'json' ? (JSON.parse(value) as T) : (value as T);
  }

  async put(key: string, value: string): Promise<void> {
    this.store.set(key, value);
  }
}

describe('NPS KV cache', () => {
  it('does not cache failed fetches as empty arrays', async () => {
    const kv = new MemoryKV();
    const result = await getCachedNPSData(kv as unknown as KVNamespace, 'events', 'yose', async () => {
      throw new Error('NPS unavailable');
    });

    assert.deepEqual(result, []);
    assert.equal(kv.store.size, 0);
  });

  it('returns stale cached data when a refresh fails', async () => {
    const kv = new MemoryKV();
    kv.store.set(
      'nps:events:yose',
      JSON.stringify({
        data: [{ id: 'cached-event' }],
        cachedAt: Date.now() - 10_000,
        expiresAt: Date.now() - 1,
      })
    );

    const result = await getCachedNPSData(kv as unknown as KVNamespace, 'events', 'yose', async () => {
      throw new Error('NPS unavailable');
    });

    assert.deepEqual(result, [{ id: 'cached-event' }]);
  });

  it('caches legitimate empty results', async () => {
    const kv = new MemoryKV();
    const result = await getCachedNPSData(kv as unknown as KVNamespace, 'events', 'yose', async () => []);
    assert.deepEqual(result, []);
    assert.equal(kv.store.size, 1);
  });
});
