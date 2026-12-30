import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

const DRIP_DIR = new URL('../emails/drip/', import.meta.url);
const PARK_PAGE = readFileSync(new URL('../src/pages/parks/[slug].astro', import.meta.url), 'utf8');
const STALE_PARK_COUNT =
  /\b63 parks\b|\b63 Parks\b|\ball 63\b|\bAll 63\b|\b63-park\b|\b63 National Parks\b|\b63 national parks\b|\b63 US national parks\b|\b63 Parks Checklist\b/i;

describe('drip email park counts', () => {
  const files = readdirSync(DRIP_DIR)
    .filter((name) => name.endsWith('.html'))
    .sort();

  it('ships the 30 numbered drip emails plus the template', () => {
    assert.equal(files.includes('00-template.html'), true);
    assert.equal(files.filter((name) => /^\d{2}-/.test(name) && name !== '00-template.html').length, 30);
  });

  it('does not keep stale 63-park counts in drip HTML', () => {
    for (const name of files) {
      const html = readFileSync(new URL(name, DRIP_DIR), 'utf8');
      assert.equal(
        STALE_PARK_COUNT.test(html),
        false,
        `${name} still has a stale 63-park count`
      );
    }
  });

  it('keeps the updated 64-park copy in the emails that mention the full park list', () => {
    const welcome = readFileSync(new URL('01-welcome.html', DRIP_DIR), 'utf8');
    const firstTimers = readFileSync(new URL('02-top-5-first-timers.html', DRIP_DIR), 'utf8');
    const byState = readFileSync(new URL('16-parks-by-state.html', DRIP_DIR), 'utf8');
    const annualPass = readFileSync(new URL('22-annual-pass.html', DRIP_DIR), 'utf8');
    const mapEmail = readFileSync(new URL('29-interactive-map.html', DRIP_DIR), 'utf8');
    const thankYou = readFileSync(new URL('30-thank-you.html', DRIP_DIR), 'utf8');

    assert.match(welcome, /Your 64 Parks Checklist Is Here/);
    assert.match(welcome, /all 64 US national parks/);
    assert.match(firstTimers, /With 64 parks to choose from/);
    assert.match(firstTimers, /See All 64 Parks/);
    assert.match(byState, /there are 64 national parks/);
    assert.match(annualPass, /all 64 national parks/);
    assert.match(mapEmail, /All 64 Parks on One Interactive Map/);
    assert.match(thankYou, /Explore All 64 Parks/);
  });

  it('leaves Day 63 in email 10 because that number is a send-day offset', () => {
    const shopTease = readFileSync(new URL('10-shop-tease.html', DRIP_DIR), 'utf8');
    assert.match(shopTease, /Email 10: Shop Gifts and Essentials \(Day 63\)/);
  });
});

describe('park page checklist link', () => {
  it('links every park page, including Chiricahua, to the shared checklist', () => {
    assert.match(PARK_PAGE, /href="\/checklist"/);
    assert.match(PARK_PAGE, /Park checklist/);
  });
});
