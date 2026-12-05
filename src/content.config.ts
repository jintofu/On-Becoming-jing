import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const artworks = defineCollection({
  loader: glob({ base: './src/content/artworks', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      slug: z.string().min(1),
      year: z.number().int().optional(),
      medium: z.string().optional(),
      dimensions: z.string().optional(),
      originalDescription: z.string().optional(),
      originalConcept: z.string().optional(),
      originalCaption: z.string().optional(),
      translatedConcept: z.string().optional(),
      translatedCaption: z.string().optional(),
      originalText: z.string().optional(),
      originalLanguage: z.string().optional(),
      coverImage: image().optional(),
      coverMedia: z.string().startsWith('/').optional(),
      coverImageAlt: z.string().optional(),
      galleryImages: z
        .array(
          z.object({
            image: image(),
            alt: z.string().optional(),
          }),
        )
        .optional(),
      audio: z
        .object({
          src: z.string(),
          title: z.string().optional(),
        })
        .optional(),
      documentation: z
        .array(
          z.object({
            title: z.string().min(1),
            href: z.string().min(1),
          }),
        )
        .optional(),
      tags: z.array(z.string()).optional(),
      status: z.enum(['incomplete', 'complete']).default('incomplete'),
      credits: z.string().optional(),
      curatorialNote: z.string().optional(),
    }),
});

export const collections = { artworks };
