import { z } from "zod";
import { wikiLevels, wikiTopicIds } from "../config/wiki";

const dateString = z
  .union([z.string(), z.date()])
  .transform((value) => (value instanceof Date ? value.toISOString() : value))
  .refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Expected a parseable date string",
  });

/** Concept id doubles as the URL slug and as the legacy `/sanasto#<id>` anchor. */
const conceptId = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Concept ids are lower-case kebab-case")
  .max(60);

const httpsUrl = z
  .string()
  .url()
  .refine((value) => value.startsWith("https://"), "Sources must use https")
  .refine(
    (value) => !/^https?:\/\/(?:example\.(?:com|org|net)|localhost|127\.0\.0\.1)/.test(value),
    "Placeholder sources are not allowed",
  );

export const wikiSourceSchema = z.object({
  title: z.string().trim().min(3).max(160),
  url: httpsUrl,
});

export const wikiFrontmatterSchema = z.object({
  id: conceptId,
  lang: z.enum(["fi", "en"]),
  title: z.string().trim().min(2).max(80),
  /** Short definition shown in lists, search results and the glossary anchor list. */
  summary: z.string().trim().min(20).max(400),
  status: z.enum(["draft", "published"]).default("draft"),
  level: z.enum(wikiLevels),
  topics: z.array(z.enum(wikiTopicIds)).min(1).max(3),
  synonyms: z.array(z.string().trim().min(2).max(60)).max(8).default([]),
  related: z.array(conceptId).max(8).default([]),
  /** Explicit guide links; lesson links are derived from the verified lesson map. */
  guides: z
    .array(z.string().regex(/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/))
    .max(6)
    .default([]),
  sources: z.array(wikiSourceSchema).min(1).max(6),
  reviewedAt: dateString,
});

export type WikiFrontmatter = z.infer<typeof wikiFrontmatterSchema>;

export interface WikiHeading {
  id: string;
  text: string;
  depth: 2 | 3;
}

export interface WikiEntry extends Omit<WikiFrontmatter, "status"> {
  kind: "wiki";
  status: "published";
  slug: string;
  routePath: string;
  bodyHtml: string;
  bodyText: string;
  wordCount: number;
  readingTimeMinutes: number;
  headings: WikiHeading[];
  /** First letters of the title, used by the alphabetical index. */
  initial: string;
  /** Concept ids of the sibling language version, resolved by the catalog. */
  pairId: string;
}

export interface WikiDraftNotice {
  id: string;
  lang: "fi" | "en";
}
