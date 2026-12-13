import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string(),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    readTime: z.string(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    baseViews: z.number().int().nonnegative().default(0),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
