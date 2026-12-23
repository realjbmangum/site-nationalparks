/**
 * Park page SEO helpers: titles, meta descriptions, and H1 text.
 * Keep SERP copy short and specific. Never dump raw NPS description paragraphs.
 */

export const PARK_TITLE_MAX = 60;
export const PARK_META_DESCRIPTION_MAX = 155;

const PRIORITY_TITLES: Record<string, string> = {
  zion: 'Zion National Park Guide: Weather, Alerts & Map (2026)',
  'grand-canyon': 'Grand Canyon National Park: Weather, Alerts & Map (2026)',
  yellowstone: 'Yellowstone National Park Guide: Weather, Alerts & Map',
  'great-smoky-mountains': 'Great Smoky Mountains National Park: Weather & Alerts',
};

const PRIORITY_DESCRIPTIONS: Record<string, string> = {
  zion: 'Plan Zion National Park: live alerts, weather, campgrounds, visitor centers, and trail tips for Angels Landing, the Narrows, and shuttle season now.',
  'grand-canyon':
    'Plan Grand Canyon National Park with live alerts, weather, campgrounds, visitor centers, South Rim trails, and a practical 2026 visit guide today.',
  yellowstone:
    'Plan Yellowstone National Park with live alerts, weather, campgrounds, visitor centers, and tips for Old Faithful, wildlife, and park roads today.',
  'great-smoky-mountains':
    'Plan Great Smoky Mountains National Park: live alerts, weather, campgrounds, visitor centers, Cades Cove drives, and trail tips for 2026 visits.',
};

export interface ParkSeoInput {
  slug: string;
  name: string;
  state: string;
}

/** Full park name that includes "National Park" once. */
export function parkFullName(name: string): string {
  const trimmed = name.trim().replace(/\s+/g, ' ');
  if (/national park$/i.test(trimmed)) {
    return trimmed.replace(/national park$/i, 'National Park');
  }
  return `${trimmed} National Park`;
}

export function parkH1(name: string): string {
  return parkFullName(name);
}

export function clampMetaDescription(
  text: string,
  max = PARK_META_DESCRIPTION_MAX
): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= max) return normalized;

  const sliced = normalized.slice(0, max);
  const lastSpace = sliced.lastIndexOf(' ');
  const clipped = (lastSpace >= 80 ? sliced.slice(0, lastSpace) : sliced).replace(
    /[.,;:!?-]+$/,
    ''
  );
  return clipped;
}

function firstTitleWithinLimit(candidates: string[], max = PARK_TITLE_MAX): string {
  const fit = candidates.find((candidate) => candidate.length <= max);
  if (fit) return fit;
  return clampMetaDescription(candidates[candidates.length - 1] ?? '', max);
}

export function parkPageTitle(park: Pick<ParkSeoInput, 'slug' | 'name'>): string {
  const custom = PRIORITY_TITLES[park.slug];
  if (custom) return custom;

  const full = parkFullName(park.name);
  return firstTitleWithinLimit([
    `${full} Guide: Weather, Alerts & Map (2026)`,
    `${full}: Weather, Alerts & Map (2026)`,
    `${full} Guide: Weather & Alerts (2026)`,
    `${full}: Weather, Alerts & Map`,
    `${full} Guide (2026)`,
    `${full} Guide`,
    full,
  ]);
}

export function parkMetaDescription(park: ParkSeoInput): string {
  const custom = PRIORITY_DESCRIPTIONS[park.slug];
  if (custom) return clampMetaDescription(custom);

  const full = parkFullName(park.name);
  const generated = `Plan your ${full} visit with live alerts, weather, campgrounds, visitor centers, and trail tips in ${park.state}.`;
  return clampMetaDescription(generated);
}
