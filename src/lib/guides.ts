import { toCanonicalUrl } from './seo.ts';

export const GUIDE_TITLE_MAX = 60;
export const GUIDE_DESCRIPTION_MAX = 160;
export const GUIDE_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export interface GuideFrontmatter {
  title: string;
  seoTitle: string;
  metaDescription: string;
  slug: string;
  lastVerified: string;
  sortOrder?: number;
}

export function isGuideSlug(value: string | undefined): value is string {
  return typeof value === 'string' && GUIDE_SLUG_PATTERN.test(value);
}

export function guidePath(slug: string): string {
  return `/guides/${slug}`;
}

export function parseGuideFrontmatter(markdown: string): {
  data: GuideFrontmatter;
  body: string;
} {
  if (!markdown.startsWith('---\n')) {
    throw new Error('Guide markdown is missing frontmatter');
  }

  const end = markdown.indexOf('\n---\n', 4);
  if (end === -1) {
    throw new Error('Guide markdown frontmatter is not closed');
  }

  const raw = markdown.slice(4, end);
  const fields: Record<string, string> = {};
  for (const line of raw.split('\n')) {
    if (!line.trim()) continue;
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    let value = line.slice(colon + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    fields[key] = value;
  }

  const data: GuideFrontmatter = {
    title: required(fields, 'title'),
    seoTitle: required(fields, 'seoTitle'),
    metaDescription: required(fields, 'metaDescription'),
    slug: required(fields, 'slug'),
    lastVerified: required(fields, 'lastVerified'),
  };

  if (fields.sortOrder) {
    data.sortOrder = Number(fields.sortOrder);
  }

  return { data, body: markdown.slice(end + 5) };
}

const MONTHS: Record<string, string> = {
  January: '01',
  February: '02',
  March: '03',
  April: '04',
  May: '05',
  June: '06',
  July: '07',
  August: '08',
  September: '09',
  October: '10',
  November: '11',
  December: '12',
};

export function lastVerifiedIsoDate(lastVerified: string): string | undefined {
  const match = lastVerified.match(/^([A-Za-z]+) (\d{1,2}), (\d{4})$/);
  if (!match) return undefined;
  const month = MONTHS[match[1]];
  if (!month) return undefined;
  return `${match[3]}-${month}-${match[2].padStart(2, '0')}`;
}

export function guideArticleSchema(guide: GuideFrontmatter, pageUrl: string) {
  const canonical = toCanonicalUrl(pageUrl);
  const dateModified = lastVerifiedIsoDate(guide.lastVerified);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.metaDescription,
    ...(dateModified ? { dateModified, datePublished: dateModified } : {}),
    author: {
      '@type': 'Organization',
      name: 'Best US National Parks',
      url: 'https://bestusnationalparks.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Best US National Parks',
      url: 'https://bestusnationalparks.com',
      logo: {
        '@type': 'ImageObject',
        url: 'https://bestusnationalparks.com/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    url: canonical,
  };
}

function required(fields: Record<string, string>, key: string): string {
  const value = fields[key];
  if (!value) throw new Error(`Guide frontmatter is missing ${key}`);
  return value;
}
