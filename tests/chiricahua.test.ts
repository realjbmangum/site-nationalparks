import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import siteConfig from '../src/data/site-config.json' with { type: 'json' };

function loadSeedRows(): string[] {
  const sql = readFileSync(new URL('../data/seed-parks.sql', import.meta.url), 'utf8');
  return [...sql.matchAll(/\('([^']+)', '([^']+)', '([^']+)'/g)].map((match) => match[0]);
}

describe('Chiricahua National Park data', () => {
  it('seeds Chiricahua as an Arizona park with the NPS chir code URL', () => {
    const sql = readFileSync(new URL('../data/seed-parks.sql', import.meta.url), 'utf8');
    assert.match(sql, /'Chiricahua', 'chiricahua', 'Arizona'/);
    assert.match(sql, /https:\/\/www\.nps\.gov\/chir\//);
    assert.match(sql, /'\/images\/parks\/chiricahua\.jpg'/);
    assert.equal(loadSeedRows().length, 64);
  });

  it('lists four Arizona parks in the seed file', () => {
    const sql = readFileSync(new URL('../data/seed-parks.sql', import.meta.url), 'utf8');
    const arizona = [...sql.matchAll(/\('[^']+', '[^']+', 'Arizona'/g)];
    assert.equal(arizona.length, 4);
    for (const slug of ['grand-canyon', 'petrified-forest', 'saguaro', 'chiricahua']) {
      assert.equal(sql.includes(`'${slug}'`), true, `missing ${slug}`);
    }
  });

  it('keeps site parkCount in sync with the seed file', () => {
    assert.equal(siteConfig.stats.parkCount, 64);
    assert.equal(siteConfig.stats.parkCount, loadSeedRows().length);
  });

  it('ships a production migration that inserts Chiricahua without rewriting other parks', () => {
    const migration = readFileSync(
      new URL('../data/migrate-chiricahua-national-park.sql', import.meta.url),
      'utf8'
    );
    assert.match(migration, /INSERT INTO parks/);
    assert.match(migration, /WHERE NOT EXISTS/);
    assert.match(migration, /'chiricahua'/);
    assert.match(migration, /nps_code = 'chir'/);
    assert.equal(migration.includes('DELETE FROM parks'), false);
    assert.equal(migration.includes('--remote'), true);
  });

  it('includes a local hero image for the park page', () => {
    const image = readFileSync(new URL('../public/images/parks/chiricahua.jpg', import.meta.url));
    assert.ok(image.length > 10000);
  });
});
