import type { z } from "zod";
import type { lessonSchema } from "../content/schema";
import type { WikiEntry } from "../content/wiki-schema";
export type ContentStatus = "draft" | "published";
export type { WikiEntry, WikiHeading, WikiFrontmatter } from "../content/wiki-schema";

export interface ArticleEntry {
  kind: "article";
  lang?: "fi" | "en";
  original?: string;
  slug: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string | null;
  routePath: string;
  status: ContentStatus;
  tags: string[];
  bodyHtml: string;
  bodyText: string;
  wordCount: number;
  readingTimeMinutes: number;
  author: string;
  featured: boolean;
}

export type RecipeLocale = "fi" | "en" | "sv" | "th";

export interface RecipeIngredient {
  amount: number | null;
  unit: string;
  item: string;
  note?: string;
}

export interface RecipeEntry {
  kind: "recipe";
  recipeId: string;
  slug: string;
  locale: RecipeLocale;
  title: string;
  category: "alkuruoka" | "paaruoka" | "jalkiruoka";
  routePath: string;
  description: string;
  ingredients: RecipeIngredient[];
  instructionsHtml: string;
  instructionsText: string[];
  notesHtml: string;
  servings: number;
  timeTotalMin: number | null;
  difficulty: string | null;
  tags: string[];
  nutrition: {
    carbsNetG: number | null;
    carbsTotalG: number | null;
    proteinG: number | null;
    fatG: number | null;
  };
}

export interface SiteContentIndex {
  exercises: Record<string, string>;
  articles: ArticleEntry[];
  lessons: Array<z.infer<typeof lessonSchema> & { html: string; sample?: string }>;
  recipes: RecipeEntry[];
  /** Published wiki concepts only. Drafts never reach the generated index. */
  wiki: WikiEntry[];
}
