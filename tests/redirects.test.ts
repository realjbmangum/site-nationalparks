import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { STATIC_SITEMAP_PATHS } from '../src/lib/sitemap.ts';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const REDIRECTS = readFileSync(new URL('../src/lib/redirects.ts', import.meta.url), 'utf8');
const MIDDLEWARE = readFileSync(new URL('../src/middleware.ts', import.meta.url), 'utf8');
const GEAR_PAGE = readFileSync(new URL('../src/pages/gear.astro', import.meta.url), 'utf8');

function walk(dir: string, files: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name === 'dist' || name === '.git') continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      walk(full, files);
    } else if (/\.(astro|ts|js|md|html|json)$/.test(name)) {
      files.push(full);
    }
  }
  return files;
}

describe('retired /gear route', () => {
  it('maps /gear and /gear/ onto /shop in the shared redirect helper', () => {
    assert.equal(REDIRECTS.includes("pathname === '/gear' || pathname === '/gear/'"), true);
    assert.equal(REDIRECTS.includes("return '/shop'"), true);
  });

  it('issues 301 redirects from middleware', () => {
    assert.equal(MIDDLEWARE.includes('status: 301'), true);
    assert.equal(MIDDLEWARE.includes('redirectTarget'), true);
  });

  it('keeps /gear out of the sitemap', () => {
    assert.equal((STATIC_SITEMAP_PATHS as readonly string[]).includes('/gear'), false);
    assert.equal((STATIC_SITEMAP_PATHS as readonly string[]).includes('/shop'), true);
  });

  it('leaves a 301 fallback on the retired gear page', () => {
    assert.equal(GEAR_PAGE.includes("Astro.redirect('/shop', 301)"), true);
    assert.equal(GEAR_PAGE.includes('amazon.com'), false);
  });

  it('removes remaining internal /gear links from site source', () => {
    const files = [...walk(join(ROOT, 'src')), ...walk(join(ROOT, 'emails'))];
    const leftovers = files.filter((file) => {
      const text = readFileSync(file, 'utf8');
      return (
        text.includes('href="/gear"') ||
        text.includes("href: '/gear'") ||
        text.includes('bestusnationalparks.com/gear')
      );
    });
    assert.deepEqual(leftovers, []);
  });
});
