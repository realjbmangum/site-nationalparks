import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { STATIC_SITEMAP_PATHS } from '../src/lib/sitemap.ts';

describe('sitemap static paths', () => {
  it('includes /checklist so the printable tracker can be indexed', () => {
    assert.equal(STATIC_SITEMAP_PATHS.includes('/checklist'), true);
  });

  it('includes other high-value static pages that were missing', () => {
    assert.equal(STATIC_SITEMAP_PATHS.includes('/shop'), true);
    assert.equal(STATIC_SITEMAP_PATHS.includes('/submit'), true);
  });

  it('omits /gear from the static sitemap paths', () => {
    assert.equal((STATIC_SITEMAP_PATHS as readonly string[]).includes('/gear'), false);
  });

  it('is the source used by the sitemap route', () => {
    const source = readFileSync(new URL('../src/pages/sitemap.xml.ts', import.meta.url), 'utf8');
    assert.equal(source.includes('STATIC_SITEMAP_PATHS'), true);
    assert.equal(source.includes("getCollection('guides')"), true);
  });
});
