import { siteContent } from "@/generated/content.generated";
import type { ArticleEntry } from "@/types/content";

export function getSiteContent() {
  return siteContent;
}

export function getLatestArticles(limit = siteContent.articles.length): ArticleEntry[] {
  return siteContent.articles.slice(0, limit);
}

export function getFeaturedArticle(): ArticleEntry | undefined {
  return siteContent.articles.find((article) => article.featured) ?? siteContent.articles[0];
}

export function getArticleBySlug(slug: string): ArticleEntry | undefined {
  return siteContent.articles.find((article) => article.slug === slug);
}
