import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getAllParks, getStatesWithCounts, REGIONS, stateNameToSlug } from '../lib/db';
import { guidePath } from '../lib/guides';
import { STATIC_SITEMAP_PATHS } from '../lib/sitemap';

const site = 'https://bestusnationalparks.com';

export const GET: APIRoute = async ({ locals }) => {
  const db = locals.runtime.env.DB;

  const [parks, states, guides] = await Promise.all([
    getAllParks(db),
    getStatesWithCounts(db),
    getCollection('guides'),
  ]);

  const pages = [...new Set([
    ...STATIC_SITEMAP_PATHS,
    ...guides.map((guide) => guidePath(guide.data.slug)),
    ...parks.map(p => `/parks/${p.slug}`),
    ...states.map(s => `/states/${stateNameToSlug(s.state)}`),
    ...Object.keys(REGIONS).map(r => `/regions/${r}`),
  ])];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>${site}${p}</loc></url>`).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
