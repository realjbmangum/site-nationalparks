import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60),
    metaDescription: z.string().max(160),
    slug: z.string(),
    lastVerified: z.string(),
    sortOrder: z.number().optional(),
  }),
});

export const collections = { guides };
