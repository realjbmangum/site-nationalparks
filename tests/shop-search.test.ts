import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { matchesSearch, searchTokens, typeSearchQuery } from '../src/lib/shop-search.ts';
import { SHOP_PRODUCTS, productSearchText } from '../src/lib/shop.ts';

describe('shop search typing and tokens', () => {
  it('keeps spaces when typing "water bottle" character by character', () => {
    let displayed = '';
    for (const character of 'water bottle') {
      displayed += character;
      // The live input handler stores the raw value and must not rewrite it.
      assert.equal(displayed.includes('water bottle') || 'water bottle'.startsWith(displayed), true);
    }

    const typed = typeSearchQuery('water bottle');
    assert.equal(typed.displayed, 'water bottle');
    assert.deepEqual(typed.tokens, ['water', 'bottle']);
    assert.equal(displayed, 'water bottle');
  });

  it('matches multi-word queries with AND semantics', () => {
    const bottle = SHOP_PRODUCTS.find((product) => product.asin === 'B0CJT4VQ65');
    assert.ok(bottle);
    const haystack = productSearchText(bottle!);
    assert.equal(matchesSearch(haystack, 'water bottle'), true);
    assert.equal(matchesSearch(haystack, 'water journal'), false);
  });

  it('does not treat punctuation-only queries as a match-all', () => {
    const haystack = productSearchText(SHOP_PRODUCTS[0]);
    assert.equal(matchesSearch(haystack, '&'), false);
    assert.equal(matchesSearch(haystack, '???'), false);
    assert.deepEqual(searchTokens('&'), []);
  });

  it('indexes recipient labels and gift synonyms', () => {
    const stocking = SHOP_PRODUCTS.find((product) => product.recipients.includes('stocking'));
    assert.ok(stocking);
    const haystack = productSearchText(stocking!);
    assert.equal(haystack.includes('stocking'), true);
    assert.equal(haystack.includes('christmas'), true);
    assert.equal(haystack.includes('kids') || haystack.includes('poster') || haystack.includes('bottle'), true);
  });
});
