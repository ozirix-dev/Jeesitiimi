import type { ArticleEntry } from "@/types/content";

interface SearchField {
  text: string;
  tokens: string[];
}

const FIELD_WEIGHTS = {
  title: { exact: 120, whole: 36, prefix: 18, substring: 6 },
  excerpt: { exact: 48, whole: 12, prefix: 8, substring: 3 },
  tags: { exact: 36, whole: 10, prefix: 6, substring: 2 },
  body: { exact: 18, whole: 5, prefix: 3, substring: 1 },
} as const;

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

export function tokenizeSearchText(value: string): string[] {
  const normalized = normalizeSearchText(value);

  if (!normalized) {
    return [];
  }

  return normalized.split(" ");
}

export function searchArticles(articles: ArticleEntry[], query: string): ArticleEntry[] {
  const normalizedQuery = normalizeSearchText(query);
  const queryTokens = tokenizeSearchText(query);

  if (!normalizedQuery || queryTokens.length === 0) {
    return [];
  }

  return articles
    .map((article) => ({
      article,
      score: scoreArticle(article, normalizedQuery, queryTokens),
    }))
    .filter((entry) => entry.score > 0)
    .sort((left, right) => {
      const scoreDelta = right.score - left.score;

      if (scoreDelta !== 0) {
        return scoreDelta;
      }

      const rightDate = Date.parse(right.article.publishedAt) || 0;
      const leftDate = Date.parse(left.article.publishedAt) || 0;

      if (rightDate !== leftDate) {
        return rightDate - leftDate;
      }

      return left.article.title.localeCompare(right.article.title, "fi");
    })
    .map((entry) => entry.article);
}

function scoreArticle(article: ArticleEntry, normalizedQuery: string, queryTokens: string[]): number {
  return (
    scoreField(
      {
        text: normalizeSearchText(article.title),
        tokens: tokenizeSearchText(article.title),
      },
      normalizedQuery,
      queryTokens,
      FIELD_WEIGHTS.title,
    ) +
    scoreField(
      {
        text: normalizeSearchText(article.excerpt),
        tokens: tokenizeSearchText(article.excerpt),
      },
      normalizedQuery,
      queryTokens,
      FIELD_WEIGHTS.excerpt,
    ) +
    scoreField(
      {
        text: article.tags.map((tag) => normalizeSearchText(tag)).join(" "),
        tokens: article.tags.flatMap((tag) => tokenizeSearchText(tag)),
      },
      normalizedQuery,
      queryTokens,
      FIELD_WEIGHTS.tags,
    ) +
    scoreField(
      {
        text: normalizeSearchText(article.bodyText),
        tokens: tokenizeSearchText(article.bodyText),
      },
      normalizedQuery,
      queryTokens,
      FIELD_WEIGHTS.body,
    )
  );
}

function scoreField(
  field: SearchField,
  normalizedQuery: string,
  queryTokens: string[],
  weights: { exact: number; whole: number; prefix: number; substring: number },
): number {
  let score = 0;

  if (field.text.includes(normalizedQuery)) {
    score += weights.exact;
  }

  for (const token of queryTokens) {
    if (!token) {
      continue;
    }

    if (field.tokens.includes(token)) {
      score += weights.whole;
      continue;
    }

    if (field.tokens.some((candidate) => candidate.startsWith(token))) {
      score += weights.prefix;
      continue;
    }

    if (field.text.includes(token)) {
      score += weights.substring;
    }
  }

  return score;
}
