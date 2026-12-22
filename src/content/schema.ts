import { z } from "zod";

const dateString = z
  .union([z.string(), z.date()])
  .transform((value) => (value instanceof Date ? value.toISOString() : value))
  .refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Expected a parseable date string",
  });

export const articleFrontmatterSchema = z.object({
  title: z.string().min(5),
  original: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
  seoTitle: z.string().min(10).optional(),
  excerpt: z.string().min(20),
  publishedAt: dateString,
  updatedAt: dateString.optional(),
  status: z.enum(["draft", "published"]).default("draft"),
  tags: z.array(z.string().min(1)).default([]),
  author: z.string().min(2),
  featured: z.boolean().default(false),
});

export const recipeFrontmatterSchema = z.object({
  title: z.string().min(1),
  recipe_id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  url_slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  category: z.enum(["alkuruoka", "paaruoka", "jalkiruoka"]),
  language: z.enum(["fi", "en", "sv", "th"]),
  status: z.enum(["draft", "published"]),
  ingredients: z
    .array(
      z.object({
        amount: z.number().nullable(),
        unit: z.string().default(""),
        item: z.string().min(1),
        note: z.string().optional(),
      }),
    )
    .min(1),
  servings: z.number().int().positive(),
  time_total_min: z.number().positive().nullable().optional(),
  difficulty: z.string().optional(),
  tags: z.array(z.string()).default([]),
  carbs_net_per_serving_g: z.number().nonnegative().nullable().optional(),
  carbs_total_per_serving_g: z.number().nonnegative().nullable().optional(),
  protein_per_serving_g: z.number().nonnegative().nullable().optional(),
  fat_per_serving_g: z.number().nonnegative().nullable().optional(),
});

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const lessonSchema = z.object({
  id: slug,
  slug,
  lang: z.enum(["fi", "en"]),
  title: z.string().trim().min(3),
  goal: z.string().trim().min(10),
  status: z.literal("published"),
  check: z.object({
    prompt: z.string().trim().min(10),
    answer: z.number().int().min(0).max(2),
    options: z
      .array(z.tuple([z.string().trim().min(2), z.string().trim().min(10)]))
      .length(3)
      .refine((rows) => new Set(rows.map(([label]) => label)).size === 3, "Duplicate choice"),
  }),
});
