import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/posts',
  }),
  schema: z.object({
    title: z.string().min(1),
    // The CMS writes dates unquoted (createdAt: 2027-01-01), which YAML
    // parses as a Date rather than a string. Accept both and normalize
    // to the YYYY-MM-DD string the rest of the site expects.
    createdAt: z
      .union([z.string(), z.date()])
      .transform((v) =>
        typeof v === 'string' ? v : v.toISOString().slice(0, 10),
      )
      .pipe(z.string().regex(/^\d{4}-\d{2}-\d{2}$/)),
    archived: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  posts,
};
