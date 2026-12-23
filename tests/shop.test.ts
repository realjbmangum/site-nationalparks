import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  AMAZON_CTA,
  AMAZON_DISCLOSURE,
  AMAZON_LINK_REL,
  SHOP_CATEGORIES,
  SHOP_PRODUCTS,
  amazonProductUrl,
  isAmazonProductUrl,
} from '../src/lib/shop.ts';
import siteConfig from '../src/data/site-config.json' with { type: 'json' };

const SHOP_PAGE = readFileSync(new URL('../src/pages/shop.astro', import.meta.url), 'utf8');
const FOOTER = readFileSync(new URL('../src/components/Footer.astro', import.meta.url), 'utf8');
const DISCLOSURE_PAGE = readFileSync(
  new URL('../src/pages/affiliate-disclosure.astro', import.meta.url),
  'utf8'
);

describe('shop catalog', () => {
  it('lists curated products in every shop category', () => {
    assert.ok(SHOP_PRODUCTS.length >= 16);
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

  it('does not store Amazon prices on catalog items', () => {
    for (const product of SHOP_PRODUCTS) {
      assert.equal('price' in product, false);
      assert.equal(/\$\d/.test(product.blurb), false);
      assert.equal(/\$\d/.test(product.name), false);
    }
  });
});

describe('shop page compliance', () => {
  it('shows the required Amazon disclosure and check-price CTA', () => {
    assert.equal(AMAZON_DISCLOSURE, 'As an Amazon Associate I earn from qualifying purchases.');
    assert.equal(SHOP_PAGE.includes('AMAZON_DISCLOSURE'), true);
    assert.equal(SHOP_PAGE.includes('AMAZON_CTA'), true);
    assert.equal(AMAZON_CTA, 'Check price on Amazon');
    assert.equal(FOOTER.includes(AMAZON_DISCLOSURE), true);
    assert.equal(DISCLOSURE_PAGE.includes(AMAZON_DISCLOSURE), true);
  });

  it('marks outbound Amazon links as sponsored and omits Coming Soon placeholders', () => {
    assert.equal(AMAZON_LINK_REL, 'sponsored noopener noreferrer');
    assert.equal(SHOP_PAGE.includes('rel={AMAZON_LINK_REL}'), true);
    assert.equal(SHOP_PAGE.includes('target="_blank"'), true);
    assert.equal(SHOP_PAGE.includes('Coming Soon'), false);
    assert.equal(SHOP_PAGE.includes('amazon.com/s?k='), false);
    assert.equal(/\$\d+\.\d{2}/.test(SHOP_PAGE), false);
  });

  it('keeps a config-ready eBay vintage slot without live collector links', () => {
    assert.equal(siteConfig.monetization.ebayPartnerNetwork.enabled, false);
    assert.equal(SHOP_PAGE.includes('id="vintage"'), true);
    assert.equal(SHOP_PAGE.includes('ebayPartnerNetwork'), true);
    assert.equal(SHOP_PAGE.includes('ebay.com'), false);
    assert.equal(SHOP_PAGE.includes('\u2014'), false);
  });
});
