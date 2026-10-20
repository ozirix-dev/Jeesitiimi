import { siteContent } from "@/generated/content.generated";
import type { ArticleEntry, RecipeEntry, RecipeLocale } from "@/types/content";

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

export function getRecipes(locale?: RecipeLocale): RecipeEntry[] {
  return siteContent.recipes.filter((recipe) => !locale || recipe.locale === locale);
}

export function getRecipeByPath(pathname: string): RecipeEntry | undefined {
  const normalized = `/${pathname.split("/").filter(Boolean).join("/")}/`;
  return siteContent.recipes.find((recipe) => recipe.routePath === normalized);
}

export function getRecipeTranslations(recipe: RecipeEntry): RecipeEntry[] {
  return siteContent.recipes.filter((entry) => entry.recipeId === recipe.recipeId);
}
