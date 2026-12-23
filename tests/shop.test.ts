import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import {
  AMAZON_CTA,
  AMAZON_DISCLOSURE,
  AMAZON_LINK_REL,
  ILLUSTRATION_DISCLOSURE,
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  SHOP_RECIPIENTS,
  amazonProductUrl,
  isAmazonProductUrl,
  ourPickProducts,
  productIllustrationPath,
  shopCollectionSchema,
} from '../src/lib/shop.ts';
import siteConfig from '../src/data/site-config.json' with { type: 'json' };

const SHOP_PAGE = readFileSync(new URL('../src/pages/shop.astro', import.meta.url), 'utf8');
const SHOP_CARD = readFileSync(new URL('../src/components/ShopProductCard.astro', import.meta.url), 'utf8');
const FOOTER = readFileSync(new URL('../src/components/Footer.astro', import.meta.url), 'utf8');
const DISCLOSURE_PAGE = readFileSync(
  new URL('../src/pages/affiliate-disclosure.astro', import.meta.url),
  'utf8'
);

describe('shop catalog', () => {
  it('lists 28 curated products in every shop category', () => {
    assert.equal(SHOP_PRODUCTS.length, 28);
    for (const category of SHOP_CATEGORIES) {
      assert.ok(
        SHOP_PRODUCTS.some((product) => product.category === category.id),
        `missing products for ${category.id}`
      );
    }
  });

  it('uses unique ASINs and direct Amazon product URLs with the associate tag', () => {
    const asins = SHOP_PRODUCTS.map((product) => product.asin);
    assert.equal(new Set(asins).size, asins.length);

    for (const product of SHOP_PRODUCTS) {
      assert.match(product.asin, /^[A-Z0-9]{10}$/);
      const url = amazonProductUrl(product.asin);
      assert.equal(url, `https://www.amazon.com/dp/${product.asin}?tag=jbmangum27-20`);
      assert.equal(isAmazonProductUrl(url), true);
      assert.equal(url.includes('/s?k='), false);
    }
  });

  it('does not store Amazon prices, ratings, or stock claims on catalog items', () => {
    for (const product of SHOP_PRODUCTS) {
      assert.equal('price' in product, false);
      assert.equal('rating' in product, false);
      assert.equal(/\$\d/.test(product.blurb), false);
      assert.equal(/\$\d/.test(product.name), false);
      assert.equal(product.recipients.length > 0, true);
      for (const recipient of product.recipients) {
        assert.ok(SHOP_RECIPIENTS.some((item) => item.id === recipient));
      }
    }
  });

  it('normalizes catalog copy and keeps illustration metadata honest', () => {
    const names = SHOP_PRODUCTS.map((product) => product.name).join('\n');
    const blurbs = SHOP_PRODUCTS.map((product) => product.blurb).join('\n');
    assert.equal(names.includes('Scratch Off'), false);
    assert.equal(names.includes('Passport To'), false);
    assert.equal(`${names}\n${blurbs}`.includes('64 parks'), false);
    assert.equal(SHOP_PRODUCTS.some((product) => 'badge' in product), false);
    for (const product of SHOP_PRODUCTS) {
      assert.equal(product.illustrationAlt.startsWith('Illustration of '), true);
    }
  });

  it('ships an original illustration for every ASIN plus the hero flat-lay', () => {
    const files = readdirSync(new URL('../public/shop/illustrations/', import.meta.url));
    assert.equal(files.length, 28);
    for (const product of SHOP_PRODUCTS) {
      const path = new URL(`../public${productIllustrationPath(product.asin)}`, import.meta.url);
      assert.equal(existsSync(path), true, `missing illustration for ${product.asin}`);
      assert.ok(statSync(path).size < 15 * 1024, `${product.asin} illustration exceeds 15 KB`);
    }
    assert.equal(existsSync(new URL('../public/shop/hero-flatlay.svg', import.meta.url)), true);
    assert.equal(existsSync(new URL('../public/og-image.jpg', import.meta.url)), true);
  });
});

describe('shop page compliance', () => {
  it('shows the required Amazon disclosure and check-price CTA', () => {
    assert.equal(AMAZON_DISCLOSURE, 'As an Amazon Associate I earn from qualifying purchases.');
    assert.equal(SHOP_PAGE.includes('AMAZON_DISCLOSURE'), true);
    assert.equal(SHOP_PAGE.includes('ILLUSTRATION_DISCLOSURE'), true);
    assert.equal(ILLUSTRATION_DISCLOSURE.includes('original illustrations'), true);
    assert.equal(SHOP_CARD.includes('AMAZON_CTA'), true);
    assert.equal(AMAZON_CTA, 'Check price on Amazon');
    assert.equal(FOOTER.includes(AMAZON_DISCLOSURE), true);
    assert.equal(DISCLOSURE_PAGE.includes(AMAZON_DISCLOSURE), true);
  });

  it('marks outbound Amazon links as sponsored and omits Coming Soon placeholders', () => {
    assert.equal(AMAZON_LINK_REL, 'sponsored noopener noreferrer');
    assert.equal(SHOP_CARD.includes('rel={AMAZON_LINK_REL}'), true);
    assert.equal(SHOP_CARD.includes('target="_blank"'), true);
    assert.equal(SHOP_PAGE.includes('Coming Soon'), false);
    assert.equal(SHOP_PAGE.includes('Vintage finds'), false);
    assert.equal(SHOP_PAGE.includes('Best seller'), false);
    assert.equal(SHOP_PAGE.includes('amazon.com/s?k='), false);
    assert.equal(/\$\d+\.\d{2}/.test(SHOP_PAGE), false);
  });

  it('keeps a config-ready eBay vintage slot without live collector links', () => {
    assert.equal(siteConfig.monetization.ebayPartnerNetwork.enabled, false);
    assert.equal(SHOP_PAGE.includes('ebayPartnerNetwork'), true);
    assert.equal(SHOP_PAGE.includes('ebay.com'), false);
    assert.equal(SHOP_PAGE.includes('\u2014'), false);
  });

  it('exposes CollectionPage JSON-LD without offers, prices, or ratings', () => {
    const schema = shopCollectionSchema('https://bestusnationalparks.com');
    const serialized = JSON.stringify(schema);
    assert.equal(schema['@type'], 'CollectionPage');
    assert.equal(schema.mainEntity['@type'], 'ItemList');
    assert.equal(schema.mainEntity.numberOfItems, 28);
    assert.equal(schema.mainEntity.itemListElement.length, 28);
    assert.equal(serialized.includes('Offer'), false);
    assert.equal(serialized.includes('price'), false);
    assert.equal(serialized.includes('AggregateRating'), false);
    assert.equal(ourPickProducts().length, 4);
    for (const item of schema.mainEntity.itemListElement) {
      assert.match(item.url, /^https:\/\/bestusnationalparks\.com\/shop#asin-[A-Z0-9]{10}$/);
    }
  });

  it('keeps catalog cards anchored and uses async image decoding', () => {
    assert.equal(SHOP_CARD.includes('decoding="async"'), true);
    assert.equal(SHOP_CARD.includes('fetchpriority'), false);
    assert.equal(SHOP_PAGE.includes('id={`asin-${product.asin}`}'), false);
    assert.equal(SHOP_CARD.includes('asin-${product.asin}'), true);
    assert.equal(SHOP_PAGE.includes('Swipe for more'), false);
  });
});
