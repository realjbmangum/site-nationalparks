import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  PARK_META_DESCRIPTION_MAX,
  PARK_TITLE_MAX,
  parkFullName,
  parkH1,
  parkMetaDescription,
  parkPageTitle,
} from '../src/lib/park-seo.ts';

interface SeedPark {
  name: string;
  slug: string;
  state: string;
}

function loadSeedParks(): SeedPark[] {
  const sql = readFileSync(new URL('../data/seed-parks.sql', import.meta.url), 'utf8');
  const parks: SeedPark[] = [];
  const pattern = /\('([^']+)', '([^']+)', '([^']+)'/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(sql))) {
    parks.push({ name: match[1], slug: match[2], state: match[3] });
  }
  return parks;
}

const parks = loadSeedParks();

describe('park SEO copy', () => {
  it('loads all 64 parks from seed data', () => {
    assert.equal(parks.length, 64);
    assert.equal(parks.some((park) => park.slug === 'chiricahua'), true);
  });

  it('does not double "National Park" in the full name or H1', () => {
    assert.equal(parkFullName('Zion'), 'Zion National Park');
    assert.equal(parkFullName('Zion National Park'), 'Zion National Park');
    assert.equal(parkH1('Great Smoky Mountains'), 'Great Smoky Mountains National Park');
    assert.equal(
      parkH1('Great Smoky Mountains National Park'),
      'Great Smoky Mountains National Park'
    );
  });

  it('keeps every park title within 60 characters and includes the full park name', () => {
    for (const park of parks) {
      const title = parkPageTitle(park);
      const full = parkFullName(park.name);

      assert.ok(
        title.length <= PARK_TITLE_MAX,
        `${park.slug} title is ${title.length} chars: ${title}`
      );
      assert.ok(
        title.length >= 45,
        `${park.slug} title is too short (${title.length}): ${title}`
      );
      assert.equal(title.includes(full), true, `${park.slug} title missing "${full}": ${title}`);
      assert.equal(
        title.includes('National Park National Park'),
        false,
        `${park.slug} title doubled National Park`
      );
    }
  });

  it('uses custom high-CTR titles for the top 4 parks', () => {
    assert.equal(
      parkPageTitle({ slug: 'zion', name: 'Zion' }),
      'Zion National Park Guide: Weather, Alerts & Map (2026)'
    );
    assert.equal(
      parkPageTitle({ slug: 'grand-canyon', name: 'Grand Canyon' }),
      'Grand Canyon National Park: Weather, Alerts & Map (2026)'
    );
    assert.equal(
      parkPageTitle({ slug: 'yellowstone', name: 'Yellowstone' }),
      'Yellowstone National Park Guide: Weather, Alerts & Map'
    );
    assert.equal(
      parkPageTitle({ slug: 'great-smoky-mountains', name: 'Great Smoky Mountains' }),
      'Great Smoky Mountains National Park: Weather & Alerts'
    );
  });

  it('caps every park meta description at 160 characters and skips raw NPS paragraphs', () => {
    const rawNps =
      'Zion National Park centers on a canyon carved by the Virgin River into 2,000-foot walls of Navajo sandstone that glow in shades of cream, pink, and red. '.repeat(
        8
      );

    for (const park of parks) {
      const description = parkMetaDescription(park);
      assert.ok(
        description.length <= 160,
        `${park.slug} description is ${description.length} chars`
      );
      assert.ok(
        description.length <= PARK_META_DESCRIPTION_MAX,
        `${park.slug} description exceeds ${PARK_META_DESCRIPTION_MAX}`
      );
      assert.ok(description.length >= 110, `${park.slug} description is too short`);
      assert.equal(description.includes('live alerts'), true);
      assert.equal(description.includes('weather'), true);
      assert.equal(description.includes('campgrounds'), true);
      assert.equal(description.includes('visitor centers'), true);
      assert.equal(description.includes(rawNps.slice(0, 40)), false);
    }
  });

  it('uses custom descriptions for the top 4 parks', () => {
    const zion = parkMetaDescription({ slug: 'zion', name: 'Zion', state: 'Utah' });
    const grandCanyon = parkMetaDescription({
      slug: 'grand-canyon',
      name: 'Grand Canyon',
      state: 'Arizona',
    });
    const yellowstone = parkMetaDescription({
      slug: 'yellowstone',
      name: 'Yellowstone',
      state: 'Wyoming',
    });
    const smokies = parkMetaDescription({
      slug: 'great-smoky-mountains',
      name: 'Great Smoky Mountains',
      state: 'Tennessee',
    });

    assert.match(zion, /Angels Landing/);
    assert.match(grandCanyon, /South Rim/);
    assert.match(yellowstone, /Old Faithful/);
    assert.match(smokies, /Cades Cove/);
  });

  it('formats every park H1 with "National Park" once', () => {
    for (const park of parks) {
      const h1 = parkH1(park.name);
      assert.equal(h1.includes('National Park'), true, `${park.slug} H1 missing National Park`);
      assert.equal(
        h1.includes('National Park National Park'),
        false,
        `${park.slug} H1 doubled National Park`
      );
      assert.equal(h1.endsWith('National Park'), true);
    }
  });
});
