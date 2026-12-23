export const AMAZON_DISCLOSURE =
  'As an Amazon Associate I earn from qualifying purchases.';

export const ILLUSTRATION_DISCLOSURE =
  'Product images are original illustrations. See the exact item on Amazon.';

export const AMAZON_TAG = 'jbmangum27-20';

export const AMAZON_CTA = 'Check price on Amazon';

export const AMAZON_LINK_REL = 'sponsored noopener noreferrer';

export type ShopCategoryId = 'maps' | 'stickers' | 'journals' | 'gifts';

export type ShopRecipientId =
  | 'first-time'
  | 'road-tripper'
  | 'kids'
  | 'collector'
  | 'stocking'
  | 'coffee-table';

export interface ShopCategory {
  id: ShopCategoryId;
  label: string;
  heading: string;
  description: string;
}

export interface ShopRecipient {
  id: ShopRecipientId;
  label: string;
}

export interface ShopProduct {
  asin: string;
  name: string;
  blurb: string;
  category: ShopCategoryId;
  recipients: ShopRecipientId[];
  illustrationAlt: string;
  ourPick?: boolean;
}

export const SHOP_CATEGORIES: ShopCategory[] = [
  {
    id: 'maps',
    label: 'Maps & Posters',
    heading: 'Scratch-Off Maps and Trackers',
    description:
      'Wall maps and handmade trackers that make it easy to mark every park you visit.',
  },
  {
    id: 'stickers',
    label: 'Stickers & Bottles',
    heading: 'Stickers and Water Bottles',
    description:
      'Park sticker packs and insulated bottles bundled with stickers for all 63 parks.',
  },
  {
    id: 'journals',
    label: 'Journals & Passports',
    heading: 'Travel Journals and Passports',
    description:
      'Passport books, stamp booklets, and trip journals for planning and remembering park visits.',
  },
  {
    id: 'gifts',
    label: 'Books & Gifts',
    heading: 'Guidebooks, Keepsakes, and Gifts',
    description:
      'Field guides, calendars, ornaments, poster sets, and coin folders for park lovers.',
  },
];

export const SHOP_RECIPIENTS: ShopRecipient[] = [
  { id: 'first-time', label: 'First-time visitor' },
  { id: 'road-tripper', label: 'Road tripper' },
  { id: 'kids', label: 'Kids & families' },
  { id: 'collector', label: 'Collector' },
  { id: 'stocking', label: 'Small gifts & stocking stuffers' },
  { id: 'coffee-table', label: 'Coffee table' },
];

export const SEASONAL_FEATURE = {
  asin: 'B0FD2268ZL',
  eyebrow: 'Gift of the Season',
  title: 'A winter journal for the parks still ahead',
  body: 'Pair a hardcover park journal with this winter’s planning reads: the 2027 pass and entrance fee guide, and our February park picks for quieter trails and lower light.',
  guides: [
    {
      href: '/guides/2027-national-park-pass-and-entrance-fee-guide',
      label: '2027 Pass Guide',
    },
    {
      href: '/guides/best-us-national-parks-february-2027',
      label: 'February 2027 Guide',
    },
  ],
} as const;

/**
 * Curated Amazon Associates catalog. ASINs were checked against live
 * amazon.com/dp product pages on December 23, 2026. Prices are omitted
 * on purpose: Associates rules forbid showing Amazon prices unless they
 * are refreshed from the API within 24 hours.
 */
export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    asin: 'B0CJVHVW7D',
    name: 'Palettes and Prints Scratch-Off Poster',
    blurb:
      'A 12 by 16 inch illustrated poster. Scratch off each park as you visit and reveal the artwork underneath.',
    category: 'maps',
    recipients: ['first-time', 'collector', 'coffee-table'],
    illustrationAlt:
      'Illustration of an unframed scratch-off national parks poster with a few parks revealed',
    ourPick: true,
  },
  {
    asin: 'B0CJVHSSMG',
    name: 'Framed National Parks Scratch-Off Poster',
    blurb:
      'The same illustrated park tracker, already framed and ready to hang as a gift.',
    category: 'maps',
    recipients: ['first-time', 'coffee-table'],
    illustrationAlt:
      'Illustration of a framed scratch-off national parks poster ready to hang',
  },
  {
    asin: 'B07H44M4S4',
    name: 'USA Map and 63 Parks Scratch-Off Bundle',
    blurb:
      'A two-map kit with a scratch-off United States map, a 63-park poster, and a scratch pen.',
    category: 'maps',
    recipients: ['road-tripper', 'first-time', 'collector'],
    illustrationAlt:
      'Illustration of a two-map scratch-off bundle with a United States map, park poster, and scratch pen',
  },
  {
    asin: 'B0F3K13QL6',
    name: 'Handmade Wooden Parks Tracker Map',
    blurb:
      'A layered wood wall map with pins, park stickers, and a checklist for tracking all 63 parks.',
    category: 'maps',
    recipients: ['collector', 'coffee-table'],
    illustrationAlt:
      'Illustration of a layered wooden national parks tracker map with pins',
  },
  {
    asin: 'B08KPWZTFG',
    name: 'Bright Standards Scratch-Off Parks Map',
    blurb:
      'A charcoal 12 by 16 inch poster with illustrated park scenes, a scratch pen, and a gift tube.',
    category: 'maps',
    recipients: ['first-time', 'stocking'],
    illustrationAlt:
      'Illustration of a charcoal scratch-off parks map with a gift tube and scratch pen',
  },
  {
    asin: 'B0BH85NL27',
    name: 'Gunjovi 63 Parks Scratch-Off Poster',
    blurb:
      'A large scratch-off park chart with original park artwork and tools for marking each visit.',
    category: 'maps',
    recipients: ['collector', 'coffee-table'],
    illustrationAlt:
      'Illustration of a large scratch-off park chart with a grid of park scenes',
  },
  {
    asin: 'B09TS55VXG',
    name: 'USA-Made National Parks Scratch-Off Map',
    blurb:
      'A USA-made 12 by 16 inch scratch-off chart that tracks visits to all 63 national parks.',
    category: 'maps',
    recipients: ['collector', 'coffee-table'],
    illustrationAlt:
      'Illustration of a USA-made scratch-off chart for tracking national park visits',
  },
  {
    asin: 'B0CN61L5CD',
    name: '156 Piece National Parks Sticker Pack',
    blurb:
      'Waterproof vinyl stickers with park and outdoor designs for bottles, laptops, and luggage.',
    category: 'stickers',
    recipients: ['kids', 'stocking', 'road-tripper'],
    illustrationAlt:
      'Illustration of a scattered pack of waterproof national park vinyl stickers',
  },
  {
    asin: 'B0DH86XR8M',
    name: "Let's Wander 63 Parks Sticker Set",
    blurb:
      'A complete set of weatherproof stickers, one for each national park, sized for bottles and journals.',
    category: 'stickers',
    recipients: ['kids', 'collector', 'stocking'],
    illustrationAlt:
      'Illustration of a complete sheet of weatherproof stickers for all 63 national parks',
  },
  {
    asin: 'B0G64CWP2H',
    name: 'BEATRI 63 Park Sticker Pack',
    blurb:
      'Non-repeating vinyl park stickers for water bottles, luggage, journals, and travel gear.',
    category: 'stickers',
    recipients: ['kids', 'stocking'],
    illustrationAlt:
      'Illustration of a fanned pack of non-repeating vinyl park stickers',
  },
  {
    asin: 'B0CJT4VQ65',
    name: 'Wondery Parks Water Bottle with 63 Stickers',
    blurb:
      'A 32 ounce insulated bottle engraved with all 63 parks, plus waterproof stickers to mark each visit.',
    category: 'stickers',
    recipients: ['road-tripper', 'kids', 'first-time'],
    illustrationAlt:
      'Illustration of an insulated water bottle engraved with park names and bundled stickers',
    ourPick: true,
  },
  {
    asin: 'B0CLT6599Q',
    name: 'BlueTrail Parks Water Bottle with Stickers',
    blurb:
      'An insulated park bottle bundled with stickers so you can track visits on the bottle itself.',
    category: 'stickers',
    recipients: ['road-tripper', 'kids'],
    illustrationAlt:
      'Illustration of a trail water bottle with a loop lid and park stickers',
  },
  {
    asin: 'B0FN7T5SVW',
    name: "Let's Wander Bottle Bundle with 63 Stickers",
    blurb:
      'A leakproof 32 ounce bottle with two sticker sets, a straw lid, and a chug lid.',
    category: 'stickers',
    recipients: ['road-tripper', 'first-time'],
    illustrationAlt:
      'Illustration of a leakproof bottle bundle with two lids and two sticker sets',
  },
  {
    asin: 'B0BZZTDKPJ',
    name: 'National Parks Bucket List Adventure Journal',
    blurb:
      'A planner, guide, journal, and stamp book in one gift box, with a checklist map poster included.',
    category: 'journals',
    recipients: ['first-time', 'coffee-table'],
    illustrationAlt:
      'Illustration of an open gift box holding a park journal, stamp book, and checklist map',
  },
  {
    asin: 'B0GW7GXRZW',
    name: 'Bucket List Journal with 63 Park Stickers',
    blurb:
      'A checklist journal with space for photos and stamps, plus stickers for every national park.',
    category: 'journals',
    recipients: ['kids', 'first-time'],
    illustrationAlt:
      'Illustration of an open checklist journal with photo corners and park stickers',
  },
  {
    asin: 'B0FD2268ZL',
    name: 'National Park Adventure Journal, Hardcover',
    blurb:
      'A hardcover journal with a two-page spread for each park, writing prompts, and tracking stickers.',
    category: 'journals',
    recipients: ['first-time', 'coffee-table'],
    illustrationAlt:
      'Illustration of a closed hardcover national park adventure journal with a ribbon bookmark',
  },
  {
    asin: 'B0DQ2D4Q5B',
    name: 'National Parks Stamp Book with Sticker Set',
    blurb:
      'A passport-sized park book with a checklist, map, and stickers for all 63 parks.',
    category: 'journals',
    recipients: ['kids', 'road-tripper', 'stocking'],
    illustrationAlt:
      'Illustration of a pocket passport-sized park stamp book beside a sticker sheet',
  },
  {
    asin: 'B002ZNDY4O',
    name: 'Passport to Your National Parks',
    blurb:
      'A classic passport-style booklet for collecting park stamps on the road.',
    category: 'journals',
    recipients: ['road-tripper', 'collector', 'first-time'],
    illustrationAlt:
      'Illustration of a classic passport-style booklet for collecting park stamps',
    ourPick: true,
  },
  {
    asin: '1464262217',
    name: '2027 National Park Foundation Wall Calendar',
    blurb:
      'The official 2027 wall calendar with park photography, planning notes, and support for the parks.',
    category: 'gifts',
    recipients: ['coffee-table', 'first-time'],
    illustrationAlt:
      'Illustration of a hanging 2027 wall calendar with a park landscape header',
  },
  {
    asin: '1426220103',
    name: '100 Parks, 5,000 Ideas',
    blurb:
      'An idea book covering national, state, and city parks across North America.',
    category: 'gifts',
    recipients: ['coffee-table', 'first-time'],
    illustrationAlt:
      'Illustration of an open park idea book with sketches and trip notes',
  },
  {
    asin: '1426222335',
    name: 'Complete National Parks Reference',
    blurb:
      'A hardcover reference to parks, monuments, historic sites, trails, and seashores.',
    category: 'gifts',
    recipients: ['coffee-table', 'collector'],
    illustrationAlt:
      'Illustration of a thick closed hardcover national parks reference book',
  },
  {
    asin: '142622057X',
    name: 'Atlas of the National Parks',
    blurb:
      'A large-format atlas with park maps, photos, and stories for planning or browsing at home.',
    category: 'gifts',
    recipients: ['coffee-table', 'collector'],
    illustrationAlt:
      'Illustration of a large open atlas showing a two-page park map spread',
  },
  {
    asin: 'B0DVSMHFTP',
    name: 'Moon USA National Parks Guide',
    blurb:
      'A complete guidebook to all 63 parks, with itineraries, hikes, and trip planning advice.',
    category: 'gifts',
    recipients: ['first-time', 'road-tripper'],
    illustrationAlt:
      'Illustration of a standing national parks guidebook with a cloth bookmark',
    ourPick: true,
  },
  {
    asin: '1426221665',
    name: 'Guide to the National Parks',
    blurb:
      'A field guide with maps, photos, and practical advice for park visits.',
    category: 'gifts',
    recipients: ['road-tripper', 'first-time'],
    illustrationAlt:
      'Illustration of a compact field guide with a folded park map tucked inside',
  },
  {
    asin: 'B0HPT3YHMH',
    name: 'Personalized National Parks Wooden Ornament',
    blurb:
      'A wooden travel ornament you can personalize with stickers from the parks you have visited.',
    category: 'gifts',
    recipients: ['stocking', 'collector'],
    illustrationAlt:
      'Illustration of a wooden travel ornament with blank sticker spaces and a hanging ribbon',
  },
  {
    asin: 'B0H7T1WRH3',
    name: 'Yellowstone Wooden Christmas Ornament',
    blurb:
      'A laser-cut Yellowstone ornament with bison, geyser, and winter scenery for park fans.',
    category: 'gifts',
    recipients: ['stocking'],
    illustrationAlt:
      'Illustration of a laser-cut wooden ornament with a bison, geyser, and winter trees',
  },
  {
    asin: 'B09QY76QRN',
    name: 'Vintage Style National Park Poster Set',
    blurb:
      'A set of 16 vintage-style park prints for a gallery wall, classroom, or gift.',
    category: 'gifts',
    recipients: ['coffee-table', 'collector'],
    illustrationAlt:
      'Illustration of a gallery wall of sixteen small vintage-style park prints',
  },
  {
    asin: '144021395X',
    name: "Warman's National Park Quarters Folder",
    blurb:
      'A collector folder for America the Beautiful National Park quarters, with notes on each site.',
    category: 'gifts',
    recipients: ['collector', 'kids', 'stocking'],
    illustrationAlt:
      'Illustration of an open collector folder with circular slots for park quarters',
  },
];

export function amazonProductUrl(asin: string, tag = AMAZON_TAG): string {
  return `https://www.amazon.com/dp/${asin}?tag=${encodeURIComponent(tag)}`;
}

export function productIllustrationPath(asin: string): string {
  return `/shop/illustrations/${asin}.svg`;
}

export function productsInCategory(category: ShopCategoryId): ShopProduct[] {
  return SHOP_PRODUCTS.filter((product) => product.category === category);
}

export function ourPickProducts(): ShopProduct[] {
  return SHOP_PRODUCTS.filter((product) => product.ourPick);
}

export function productByAsin(asin: string): ShopProduct | undefined {
  return SHOP_PRODUCTS.find((product) => product.asin === asin);
}

export function categoryLabel(category: ShopCategoryId): string {
  return SHOP_CATEGORIES.find((item) => item.id === category)?.label ?? category;
}

export function recipientLabel(recipient: ShopRecipientId): string {
  return SHOP_RECIPIENTS.find((item) => item.id === recipient)?.label ?? recipient;
}

const CATEGORY_SYNONYMS: Record<ShopCategoryId, string[]> = {
  maps: ['poster', 'map', 'scratch-off', 'scratch', 'tracker'],
  stickers: ['sticker', 'stickers', 'bottle', 'water', 'canteen'],
  journals: ['journal', 'passport', 'stamp', 'notebook'],
  gifts: ['book', 'guide', 'guidebook', 'gift', 'calendar', 'ornament'],
};

const RECIPIENT_SYNONYMS: Record<ShopRecipientId, string[]> = {
  'first-time': ['first', 'visit', 'beginner'],
  'road-tripper': ['road', 'trip', 'travel'],
  kids: ['kids', 'kid', 'children', 'family', 'families'],
  collector: ['collector', 'collect'],
  stocking: ['stocking', 'christmas', 'small', 'stuffer'],
  'coffee-table': ['coffee', 'table', 'home'],
};

export function productSearchText(product: ShopProduct): string {
  const parts = [
    product.name,
    product.blurb,
    categoryLabel(product.category),
    ...CATEGORY_SYNONYMS[product.category],
    ...product.recipients.flatMap((recipient) => [
      recipient,
      recipientLabel(recipient),
      ...RECIPIENT_SYNONYMS[recipient],
    ]),
  ];

  const hay = `${product.name} ${product.blurb}`.toLowerCase();
  if (hay.includes('bottle')) parts.push('water bottle', 'bottle');
  if (hay.includes('ornament')) parts.push('christmas', 'stocking', 'ornament');
  if (hay.includes('calendar')) parts.push('2027', 'calendar');
  if (hay.includes('poster')) parts.push('poster');
  if (hay.includes('passport')) parts.push('passport', 'stamp');

  return parts.join(' ').toLowerCase();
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

export function shopCollectionSchema(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'National Park Gift Shop',
    url: `${siteUrl}/shop`,
    description:
      'Curated maps, stickers, journals, guidebooks, and gifts for people who love America\'s national parks.',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Best US National Parks',
      url: siteUrl,
    },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: SHOP_PRODUCTS.length,
      itemListElement: SHOP_PRODUCTS.map((product, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: product.name,
        url: `${siteUrl}/shop#asin-${product.asin}`,
      })),
    },
  };
}

/**
 * eBay Partner Network stays off until the account is approved.
 * Flip enabled and add a campaign ID in site-config.json, then list
 * collector products here. Keep this slot free of placeholder links.
 * The shop page renders nothing unless real collector items exist.
 */
export const ebayPartnerNetwork = {
  enabled: false,
  campaignId: '',
};

export const EBAY_COLLECTOR_ITEMS: Array<{
  title: string;
  url: string;
}> = [];
