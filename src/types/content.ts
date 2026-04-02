export type ContentStatus = "draft" | "published";

export interface ArticleEntry {
  kind: "article";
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

export interface SiteContentIndex {
  articles: ArticleEntry[];
}
