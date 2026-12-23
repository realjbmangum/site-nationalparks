export const AMAZON_DISCLOSURE =
  'As an Amazon Associate I earn from qualifying purchases.';

export const AMAZON_TAG = 'jbmangum27-20';

export const AMAZON_CTA = 'Check price on Amazon';

export const AMAZON_LINK_REL = 'sponsored noopener noreferrer';

export type ShopCategoryId =
  | 'maps'
  | 'stickers'
  | 'journals'
  | 'gifts';

export interface ShopCategory {
  id: ShopCategoryId;
  label: string;
  heading: string;
  description: string;
}

export interface ShopProduct {
  asin: string;
  name: string;
  blurb: string;
  category: ShopCategoryId;
  badge: string;
}

export const SHOP_CATEGORIES: ShopCategory[] = [
  {
    id: 'maps',
    label: 'Maps and trackers',
    heading: 'Scratch-Off Maps and Trackers',
    description:
      'Wall maps and handmade trackers that make it easy to mark every park you visit.',
  },
  {
    id: 'stickers',
    label: 'Stickers and bottles',
    heading: 'Stickers and Water Bottles',
    description:
      'Park sticker packs and insulated bottles bundled with stickers for all 63 parks.',
  },
  {
    id: 'journals',
    label: 'Journals and guidebooks',
    heading: 'Travel Journals and Guidebooks',
    description:
      'Passport books, trip journals, calendars, and field guides for planning and remembering park visits.',
  },
  {
    id: 'gifts',
    label: 'Gifts and keepsakes',
    heading: 'Park Gifts and Keepsakes',
    description:
      'Ornaments, poster sets, and coin folders that make easy gifts for park lovers.',
  },
];

/**
 * Curated Amazon Associates catalog. ASINs were checked against live
 * amazon.com/dp product pages on December 23, 2026. Prices are omitted
 * on purpose: Associates rules forbid showing Amazon prices unless they
 * are refreshed from the API within 24 hours.
 */
export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    asin: 'B0CJVHVW7D',
    name: 'Palettes and Prints Scratch Off Poster',
    blurb:
      'A 12 by 16 inch illustrated poster. Scratch off each park as you visit and reveal the artwork underneath.',
    category: 'maps',
    badge: 'Best seller',
  },
  {
    asin: 'B0CJVHSSMG',
    name: 'Framed National Parks Scratch Off Poster',
    blurb:
      'The same illustrated park tracker, already framed and ready to hang as a gift.',
    category: 'maps',
    badge: 'Gift ready',
  },
  {
    asin: 'B07H44M4S4',
    name: 'USA Map and 63 Parks Scratch Off Bundle',
    blurb:
      'A two-map kit with a scratch-off United States map, a 63-park poster, and a scratch pen.',
    category: 'maps',
    badge: 'Bundle',
  },
  {
    asin: 'B0F3K13QL6',
    name: 'Handmade Wooden Parks Tracker Map',
    blurb:
      'A layered wood wall map with pins, park stickers, and a checklist for tracking all 63 parks.',
    category: 'maps',
    badge: 'Handmade',
  },
  {
    asin: 'B08KPWZTFG',
    name: 'Bright Standards Scratch Off Parks Map',
    blurb:
      'A charcoal 12 by 16 inch poster with arrowhead park art, a scratch pen, and a gift tube.',
    category: 'maps',
    badge: 'Travel gift',
  },
  {
    asin: 'B0BH85NL27',
    name: 'Gunjovi 63 Parks Scratch Off Poster',
    blurb:
      'A large scratch-off park chart with original park artwork and tools for marking each visit.',
    category: 'maps',
    badge: 'Wall chart',
  },
  {
    asin: 'B09TS55VXG',
    name: 'Pop Chart National Parks Scratch-Off Map',
    blurb:
      'A USA-made 12 by 16 inch scratch-off chart that tracks visits to all 63 national parks.',
    category: 'maps',
    badge: 'Made in USA',
  },
  {
    asin: 'B0CN61L5CD',
    name: '156 Piece National Parks Sticker Pack',
    blurb:
      'Waterproof vinyl stickers with park and outdoor designs for bottles, laptops, and luggage.',
    category: 'stickers',
    badge: 'Best seller',
  },
  {
    asin: 'B0DH86XR8M',
    name: "Let's Wander 63 Parks Sticker Set",
    blurb:
      'A complete set of weatherproof stickers, one for each national park, sized for bottles and journals.',
    category: 'stickers',
    badge: 'All 63 parks',
  },
  {
    asin: 'B0G64CWP2H',
    name: 'BEATRI 63 Park Sticker Pack',
    blurb:
      'Non-repeating vinyl park stickers for water bottles, luggage, journals, and travel gear.',
    category: 'stickers',
    badge: '63 designs',
  },
  {
    asin: 'B0CJT4VQ65',
    name: 'Wondery Parks Water Bottle with 63 Stickers',
    blurb:
      'A 32 ounce insulated bottle engraved with all 63 parks, plus waterproof stickers to mark each visit.',
    category: 'stickers',
    badge: 'Best seller',
  },
  {
    asin: 'B0CLT6599Q',
    name: 'BlueTrail Parks Water Bottle with Stickers',
    blurb:
      'An insulated park bottle bundled with stickers so you can track visits on the bottle itself.',
    category: 'stickers',
    badge: 'Bottle bundle',
  },
  {
    asin: 'B0FN7T5SVW',
    name: "Let's Wander Bottle Bundle with 63 Stickers",
    blurb:
      'A leakproof 32 ounce bottle with two sticker sets, a straw lid, and a chug lid.',
    category: 'stickers',
    badge: 'Gift pack',
  },
  {
    asin: 'B0BZZTDKPJ',
    name: 'National Parks Bucket List Adventure Journal',
    blurb:
      'A planner, guide, journal, and stamp book in one gift box, with a checklist map poster included.',
    category: 'journals',
    badge: 'Best seller',
  },
  {
    asin: 'B0GW7GXRZW',
    name: 'Bucket List Journal with 63 Park Stickers',
    blurb:
      'A checklist journal with space for photos and stamps, plus stickers for every national park.',
    category: 'journals',
    badge: 'Stickers included',
  },
  {
    asin: 'B0FD2268ZL',
    name: 'National Park Adventure Journal, Hardcover',
    blurb:
      'A hardcover journal with a two-page spread for each park, writing prompts, and tracking stickers.',
    category: 'journals',
    badge: 'Hardcover',
  },
  {
    asin: 'B0DQ2D4Q5B',
    name: 'National Parks Stamp Book with Sticker Set',
    blurb:
      'A passport-sized park book with a checklist, map, and stickers for all 63 parks.',
    category: 'journals',
    badge: 'Pocket size',
  },
  {
    asin: 'B002ZNDY4O',
    name: 'Passport To Your National Parks',
    blurb:
      'The official Eastern National passport book for collecting park stamps on the road.',
    category: 'journals',
    badge: 'Classic',
  },
  {
    asin: '1464262217',
    name: '2027 National Park Foundation Wall Calendar',
    blurb:
      'The official 2027 wall calendar with park photography, planning notes, and support for the parks.',
    category: 'journals',
    badge: '2027',
  },
  {
    asin: '1426220103',
    name: '100 Parks, 5,000 Ideas',
    blurb:
      'A National Geographic idea book covering national, state, and city parks across North America.',
    category: 'journals',
    badge: 'Trip ideas',
  },
  {
    asin: '1426222335',
    name: 'National Geographic Complete National Parks',
    blurb:
      'A hardcover reference to parks, monuments, historic sites, trails, and seashores.',
    category: 'journals',
    badge: 'Reference',
  },
  {
    asin: '142622057X',
    name: 'National Geographic Atlas of the National Parks',
    blurb:
      'A large-format atlas with park maps, photos, and stories for planning or browsing at home.',
    category: 'journals',
    badge: 'Atlas',
  },
  {
    asin: 'B0DVSMHFTP',
    name: 'Moon USA National Parks Guide',
    blurb:
      'A complete Moon guidebook to all 63 parks, with itineraries, hikes, and trip planning advice.',
    category: 'journals',
    badge: 'All 63 parks',
  },
  {
    asin: '1426221665',
    name: 'National Geographic Guide to National Parks',
    blurb:
      'The 9th edition field guide with maps, photos, and practical advice for park visits.',
    category: 'journals',
    badge: 'Field guide',
  },
  {
    asin: 'B0HPT3YHMH',
    name: 'Personalized National Parks Wooden Ornament',
    blurb:
      'A wooden travel ornament you can personalize with stickers from the parks you have visited.',
    category: 'gifts',
    badge: 'Holiday',
  },
  {
    asin: 'B0H7T1WRH3',
    name: 'Yellowstone Wooden Christmas Ornament',
    blurb:
      'A laser-cut Yellowstone ornament with bison, geyser, and winter scenery for park fans.',
    category: 'gifts',
    badge: 'Yellowstone',
  },
  {
    asin: 'B09QY76QRN',
    name: 'Vintage Style National Park Poster Set',
    blurb:
      'A set of 16 vintage-style park prints for a gallery wall, classroom, or gift.',
    category: 'gifts',
    badge: 'Wall art',
  },
  {
    asin: '144021395X',
    name: "Warman's National Park Quarters Folder",
    blurb:
      'A collector folder for America the Beautiful National Park quarters, with notes on each site.',
    category: 'gifts',
    badge: 'Collecting',
  },
];

export function amazonProductUrl(asin: string, tag = AMAZON_TAG): string {
  return `https://www.amazon.com/dp/${asin}?tag=${encodeURIComponent(tag)}`;
}

export function productsInCategory(category: ShopCategoryId): ShopProduct[] {
  return SHOP_PRODUCTS.filter((product) => product.category === category);
}

export function isAmazonProductUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'www.amazon.com' &&
      /^\/dp\/[A-Z0-9]{10}$/.test(parsed.pathname) &&
      parsed.searchParams.get('tag') === AMAZON_TAG
    );
  } catch {
    return false;
  }
}

/**
 * eBay Partner Network stays off until the account is approved.
 * Flip enabled and add a campaign ID in site-config.json, then list
 * collector products here. Keep this slot free of placeholder links.
 */
export const ebayPartnerNetwork = {
  enabled: false,
  campaignId: '',
};
