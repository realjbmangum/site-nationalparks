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
  '2027-national-park-pass-and-entrance-fee-guide',
  'best-us-national-parks-february-2027',
  'best-us-national-parks-march-2027',
  'spring-break-2027-national-parks',
  'meet-chiricahua-americas-64th-national-park',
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

  it('publishes all approved guide slugs', () => {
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
    assert.match(january.body, /\[64 National Parks Checklist\]\(\/checklist\)/);
    assert.match(
      january.body,
      /\/guides\/2027-national-park-reservations-permit-deadlines-tracker/
    );

    assert.match(tracker.body, /## 2027 master deadlines calendar/);
    assert.match(tracker.body, /Angels Landing seasonal lottery, January 1-20, 2027/);
    assert.match(tracker.body, /\/guides\/best-us-national-parks-january-2027/);
    assert.match(tracker.body, /\[shop\]\(\/shop\)/);
    assert.match(tracker.body, /\[64 National Parks Checklist\]\(\/checklist\)/);

    const passGuide = guides.find((guide) => guide.data.slug === PUBLISHED_SLUGS[2]);
    const february = guides.find((guide) => guide.data.slug === PUBLISHED_SLUGS[3]);
    assert.ok(passGuide);
    assert.ok(february);

    assert.match(passGuide.body, /## America the Beautiful passes at a glance/);
    assert.match(passGuide.body, /\$80/);
    assert.match(passGuide.body, /\$250/);
    assert.match(passGuide.body, /\$100 per person/);
    assert.match(passGuide.body, /## Frequently asked questions/);
    assert.match(passGuide.body, /\[shop\]\(\/shop\)/);
    assert.match(
      passGuide.body,
      /\/guides\/best-us-national-parks-february-2027/
    );

    assert.match(february.body, /Below are 11 national parks that work well in February/);
    assert.equal(february.body.includes('Below are 10 national parks'), false);
    assert.match(february.body, /## Quick comparison: best national parks in February/);
    assert.match(february.body, /\| \[Death Valley\]\(\/parks\/death-valley\)/);
    assert.match(february.body, /\| \[Grand Canyon\]\(\/parks\/grand-canyon\) \(South Rim\)/);
    assert.match(february.body, /## Frequently asked questions/);
    assert.match(february.body, /\[shop\]\(\/shop\)/);
    assert.match(
      february.body,
      /\/guides\/2027-national-park-pass-and-entrance-fee-guide/
    );
    assert.match(february.body, /\/guides\/best-us-national-parks-march-2027/);

    const march = guides.find((guide) => guide.data.slug === PUBLISHED_SLUGS[4]);
    const springBreak = guides.find((guide) => guide.data.slug === PUBLISHED_SLUGS[5]);
    const chiricahua = guides.find((guide) => guide.data.slug === PUBLISHED_SLUGS[6]);
    assert.ok(march);
    assert.ok(springBreak);
    assert.ok(chiricahua);

    assert.match(march.body, /## Quick comparison: best national parks in March/);
    assert.match(march.body, /\| \[Death Valley\]\(\/parks\/death-valley\)/);
    assert.match(march.body, /\| \[Chiricahua\]\(\/parks\/chiricahua\)/);
    assert.match(march.body, /## Frequently asked questions/);
    assert.match(march.body, /\[shop\]\(\/shop\)/);
    assert.match(march.body, /\[64 National Parks Checklist\]\(\/checklist\)/);
    assert.match(march.body, /\/guides\/spring-break-2027-national-parks/);
    assert.match(march.body, /\/guides\/meet-chiricahua-americas-64th-national-park/);
    assert.equal(march.body.includes('Editor notes'), false);
    assert.equal(march.markdown.includes('draft for Brian'), false);

    assert.match(springBreak.body, /## Best spring break parks by trip type/);
    assert.match(springBreak.body, /## Timed-entry and reservation needs for spring 2027/);
    assert.match(springBreak.body, /## Frequently asked questions/);
    assert.match(springBreak.body, /\[shop\]\(\/shop\)/);
    assert.match(springBreak.body, /\[64 National Parks Checklist\]\(\/checklist\)/);
    assert.match(springBreak.body, /\/guides\/best-us-national-parks-march-2027/);
    assert.equal(springBreak.body.includes('Editor notes'), false);

    assert.match(chiricahua.body, /## When and how Chiricahua became a national park/);
    assert.match(chiricahua.body, /64th national park/);
    assert.match(chiricahua.body, /Chiricahua is the newest national park, and it brings the total to 64/);
    assert.match(chiricahua.body, /## Frequently asked questions/);
    assert.match(chiricahua.body, /\[shop\]\(\/shop\)/);
    assert.match(chiricahua.body, /\[64 National Parks Checklist\]\(\/checklist\)/);
    assert.match(chiricahua.body, /\/guides\/best-us-national-parks-march-2027/);
    assert.equal(chiricahua.body.includes('Editor notes'), false);
    assert.equal(chiricahua.body.includes('63 national parks'), false);
    assert.equal(chiricahua.body.includes('63rd'), false);
  });

  it('keeps comparison-table park names from breaking mid-word', () => {
    const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
    assert.equal(css.includes('.guide-article td a'), true);
    assert.equal(css.includes('white-space: nowrap'), true);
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

  it('features all published articles on the guides index', () => {
    const source = readFileSync(new URL('../src/pages/guides.astro', import.meta.url), 'utf8');
    assert.equal(source.includes("getCollection('guides')"), true);
    assert.equal(source.includes('guidePath(guide.data.slug)'), true);
    assert.equal(source.includes('first-time-visitor'), true);
    assert.equal(source.includes('utah-mighty-five'), true);
    assert.equal(source.includes('$80 annual pass'), false);
    assert.equal(source.includes('the $80 annual pass pays for itself'), false);
    assert.equal(
      source.includes('Yosemite, Glacier, Rocky Mountain, and Arches now require timed entry'),
      false
    );
    assert.equal(source.includes('$80'), true);
    assert.equal(source.includes('$250'), true);
    assert.equal(source.includes('$100 per-person'), true);
    assert.equal(
      source.includes('/guides/2027-national-park-pass-and-entrance-fee-guide'),
      true
    );
    assert.equal(
      source.includes('/guides/2027-national-park-reservations-permit-deadlines-tracker'),
      true
    );
    assert.equal(source.includes('Glacier announced that vehicle reservations will not be required'), true);
    assert.equal(source.includes('Yosemite and Arches dropped timed entry in 2026'), true);
    assert.equal(source.includes('\u2014'), false);
    assert.equal(source.includes('/gear'), false);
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

describe('approved drip email source files', () => {
  it('keeps emails 8, 10, and 22 aligned with the updated shop and pass copy', () => {
    const email8 = readFileSync(new URL('../emails/drip/08-gear-essentials.html', import.meta.url), 'utf8');
    const email10 = readFileSync(new URL('../emails/drip/10-shop-tease.html', import.meta.url), 'utf8');
    const email22 = readFileSync(new URL('../emails/drip/22-annual-pass.html', import.meta.url), 'utf8');

    assert.equal(email8.includes('https://bestusnationalparks.com/shop'), true);
    assert.equal(email8.includes('/gear'), false);
    assert.equal(email8.includes('Shop Park Trip Essentials'), true);

    assert.equal(email10.includes('Park gifts and trip essentials, all in one place'), true);
    assert.equal(email10.includes('https://bestusnationalparks.com/shop'), true);
    assert.equal(email10.includes('Coming soon: National park badge merch'), false);

    assert.equal(email22.includes('$250'), true);
    assert.equal(email22.includes('$100 nonresident fee per person'), true);
    assert.equal(email22.includes('For U.S. residents, the pass costs'), true);
  });
});
