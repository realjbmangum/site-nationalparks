import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import {
  GUIDE_DESCRIPTION_MAX,
  GUIDE_TITLE_MAX,
  guideArticleSchema,
  guidePath,
  isGuideSlug,
  parseGuideFrontmatter,
} from '../src/lib/guides.ts';
import { STATIC_SITEMAP_PATHS } from '../src/lib/sitemap.ts';

const GUIDES_DIR = new URL('../src/content/guides/', import.meta.url);
const PUBLISHED_SLUGS = [
  'best-us-national-parks-january-2027',
  '2027-national-park-reservations-permit-deadlines-tracker',
] as const;

function loadGuideFiles() {
  return readdirSync(GUIDES_DIR)
    .filter((name) => name.endsWith('.md'))
    .map((name) => {
      const markdown = readFileSync(new URL(name, GUIDES_DIR), 'utf8');
      return { name, markdown, ...parseGuideFrontmatter(markdown) };
    });
}

describe('published guide articles', () => {
  const guides = loadGuideFiles();

  it('publishes both approved guide slugs', () => {
    const slugs = guides.map((guide) => guide.data.slug).sort();
    assert.deepEqual(slugs, [...PUBLISHED_SLUGS].sort());
  });

  it('keeps article titles and descriptions within SEO limits', () => {
    for (const guide of guides) {
      assert.equal(guide.data.slug, guide.name.replace(/\.md$/, ''));
      assert.ok(
        guide.data.seoTitle.length <= GUIDE_TITLE_MAX,
        `${guide.data.slug} title is ${guide.data.seoTitle.length} chars`
      );
      assert.ok(
        guide.data.metaDescription.length <= GUIDE_DESCRIPTION_MAX,
        `${guide.data.slug} description is ${guide.data.metaDescription.length} chars`
      );
    }
  });

  it('preserves article prose, tables, FAQs, and internal links', () => {
    const january = guides.find((guide) => guide.data.slug === PUBLISHED_SLUGS[0]);
    const tracker = guides.find((guide) => guide.data.slug === PUBLISHED_SLUGS[1]);
    assert.ok(january);
    assert.ok(tracker);

    assert.match(january.body, /## Quick comparison: best national parks in January/);
    assert.match(january.body, /\| \[Everglades\]\(\/parks\/everglades\)/);
    assert.match(january.body, /## Frequently asked questions/);
    assert.match(january.body, /\[shop\]\(\/shop\)/);
    assert.match(january.body, /\[63 National Parks Checklist\]\(\/checklist\)/);
    assert.match(
      january.body,
      /\/guides\/2027-national-park-reservations-permit-deadlines-tracker/
    );

    assert.match(tracker.body, /## 2027 master deadlines calendar/);
    assert.match(tracker.body, /Angels Landing seasonal lottery, January 1-20, 2027/);
    assert.match(tracker.body, /\/guides\/best-us-national-parks-january-2027/);
    assert.match(tracker.body, /\[shop\]\(\/shop\)/);
    assert.match(tracker.body, /\[63 National Parks Checklist\]\(\/checklist\)/);
  });

  it('does not introduce em dashes or /gear links in the articles', () => {
    for (const guide of guides) {
      assert.equal(guide.markdown.includes('\u2014'), false, `${guide.data.slug} has an em dash`);
      assert.equal(guide.markdown.includes('/gear'), false, `${guide.data.slug} links to /gear`);
    }
  });

  it('builds Article JSON-LD with a canonical URL', () => {
    const january = guides.find((guide) => guide.data.slug === PUBLISHED_SLUGS[0]);
    assert.ok(january);
    const schema = guideArticleSchema(
      january.data,
      `https://bestusnationalparks.com${guidePath(january.data.slug)}`
    );
    assert.equal(schema['@type'], 'Article');
    assert.equal(schema.headline, january.data.title);
    assert.equal(
      schema.url,
      'https://bestusnationalparks.com/guides/best-us-national-parks-january-2027'
    );
    assert.equal(schema.dateModified, '2026-12-22');
  });
});

describe('guide routes', () => {
  it('accepts published slugs and rejects unknown or unsafe slugs', () => {
    for (const slug of PUBLISHED_SLUGS) {
      assert.equal(isGuideSlug(slug), true);
    }
    assert.equal(isGuideSlug('not-a-published-guide'), true);
    assert.equal(isGuideSlug('../etc/passwd'), false);
    assert.equal(isGuideSlug('Bad Slug'), false);
    assert.equal(isGuideSlug(undefined), false);
  });

  it('returns 404 for unknown guide slugs in the article route', () => {
    const source = readFileSync(
      new URL('../src/pages/guides/[slug].astro', import.meta.url),
      'utf8'
    );
    assert.equal(source.includes('notFound'), true);
    assert.equal(source.includes("getEntry('guides', slug)"), true);
    assert.equal(source.includes('if (!entry'), true);
  });

  it('features both articles on the guides index', () => {
    const source = readFileSync(new URL('../src/pages/guides.astro', import.meta.url), 'utf8');
    assert.equal(source.includes("getCollection('guides')"), true);
    assert.equal(source.includes('guidePath(guide.data.slug)'), true);
    assert.equal(source.includes('first-time-visitor'), true);
    assert.equal(source.includes('utah-mighty-five'), true);
  });
});

describe('sitemap, footer, and navigation', () => {
  it('lists published guides from the collection and omits /gear', () => {
    const sitemapRoute = readFileSync(
      new URL('../src/pages/sitemap.xml.ts', import.meta.url),
      'utf8'
    );
    assert.equal(sitemapRoute.includes("getCollection('guides')"), true);
    assert.equal(sitemapRoute.includes('guidePath(guide.data.slug)'), true);
    assert.equal((STATIC_SITEMAP_PATHS as readonly string[]).includes('/gear'), false);
    assert.equal((STATIC_SITEMAP_PATHS as readonly string[]).includes('/shop'), true);
    assert.equal((STATIC_SITEMAP_PATHS as readonly string[]).includes('/guides'), true);

    for (const slug of PUBLISHED_SLUGS) {
      assert.equal(guidePath(slug), `/guides/${slug}`);
    }
  });

  it('removes /gear from footer and nav and keeps /shop linked', () => {
    const footer = readFileSync(new URL('../src/components/Footer.astro', import.meta.url), 'utf8');
    const nav = readFileSync(new URL('../src/components/Nav.astro', import.meta.url), 'utf8');
    const layout = readFileSync(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');

    assert.equal(footer.includes('/gear'), false);
    assert.equal(nav.includes('/gear'), false);
    assert.equal(layout.includes('/gear'), false);
    assert.equal(footer.includes("href: '/shop'"), true);
    assert.equal(nav.includes("href: '/shop'"), true);
  });
});
