import { z } from "zod";

const dateString = z
  .union([z.string(), z.date()])
  .transform((value) => (value instanceof Date ? value.toISOString() : value))
  .refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Expected a parseable date string",
  });

export const articleFrontmatterSchema = z.object({
  title: z.string().min(5),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
    .optional(),
  seoTitle: z.string().min(10).optional(),
  excerpt: z.string().min(20),
  publishedAt: dateString,
  updatedAt: dateString.optional(),
  status: z.enum(["draft", "published"]).default("published"),
  tags: z.array(z.string().min(1)).default([]),
  author: z.string().min(2),
  featured: z.boolean().default(false),
});
