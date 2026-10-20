import { siteConfig } from "./site";
import type { ArticleEntry, RecipeEntry, RecipeLocale } from "../types/content";

export type SeoData = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  alternates?: Array<{ locale: RecipeLocale | "x-default"; path: string }>;
  recipe?: RecipeEntry;
  language?: RecipeLocale;
};

const recipeIndexes: Record<string, { locale: RecipeLocale; title: string; description: string }> = {
  "/reseptit": { locale: "fi", title: "Reseptit | Jeesitiimi", description: "Selkeitä reseptejä arkeen." },
  "/en/recipes": { locale: "en", title: "Recipes | Jeesitiimi", description: "Straightforward recipes for everyday cooking." },
  "/sv/recept": { locale: "sv", title: "Recept | Jeesitiimi", description: "Enkla recept för vardagen." },
  "/th/recipes": { locale: "th", title: "สูตรอาหาร | Jeesitiimi", description: "สูตรอาหารเรียบง่ายสำหรับทุกวัน" },
};

export const staticRouteSeo = {
  "/": {
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
  },
  "/articles": {
    title: "Oppaat tietokonehuoltoon | Jeesitiimi",
    description:
      "Jeesitiimin oppaat auttavat hitaaseen Windows-koneeseen, levytilaan, varmuuskopioihin ja datariskien tunnistamiseen.",
  },
  "/miten-apu-etenee": {
    title: "Miten tietokoneapu etenee | Jeesitiimi",
    description:
      "Katso milloin tietokoneongelma sopii itseohjeeseen, milloin tarvitaan tarkistus ja milloin data voi olla vaarassa.",
  },
  "/search": {
    title: "Hae tietokonehuollon oppaita | Jeesitiimi",
    description: "Hae Jeesitiimin ohjeita Windowsiin, levytilaan, varmuuskopioihin ja turvalliseen etenemiseen.",
  },
  "/about": {
    title: "Meistä | Jeesitiimi",
    description:
      "Jeesitiimi julkaisee selkeitä tietokonehuollon ohjeita, joissa tunnistetaan ensin ongelma ja pysähdytään datariskissä.",
  },
  "/contact": {
    title: "Yhteys tietokonehuoltoon | Jeesitiimi",
    description:
      "Ota yhteyttä Jeesitiimiin osoitteessa huolto@jeesitiimi.com, kun ohje ei riitä tai data voi olla vaarassa.",
  },
  "/tietosuoja": {
    title: "Tietosuojaseloste | Jeesitiimi",
    description:
      "Lue miten Jeesitiimi käsittelee sivuston teknisiä tietoja, yhteydenottoja, huoltoapua, evästeitä, analytiikkaa ja säilytysaikoja.",
  },
} satisfies Record<string, Omit<SeoData, "path">>;

function normalizePathname(pathname: string): string {
  if (pathname === "/") {
    return pathname;
  }

  return pathname.replace(/\/+$/, "");
}

export function resolveSeoData(pathname: string, articles: ArticleEntry[], recipes: RecipeEntry[] = []): SeoData {
  const normalizedPathname = normalizePathname(pathname);
  const articleMatch = normalizedPathname.match(/^\/articles\/([^/]+)$/);

  if (articleMatch) {
    const article = articles.find((entry) => entry.slug === articleMatch[1]);

    if (article) {
      return {
        title: `${article.seoTitle} | Jeesitiimi`,
        description: article.excerpt,
        path: article.routePath,
        type: "article",
      };
    }
  }

  const recipe = recipes.find((entry) => normalizePathname(entry.routePath) === normalizedPathname);
  if (recipe) {
    const translations = recipes.filter((entry) => entry.recipeId === recipe.recipeId);
    return {
      title: `${recipe.title} | Jeesitiimi`, description: recipe.description || `${recipe.title} – Jeesitiimin resepti.`,
      path: recipe.routePath, language: recipe.locale, alternates: [...translations.map((entry) => ({ locale: entry.locale, path: entry.routePath })),
        ...(translations.some((entry) => entry.locale === "fi") ? [{ locale: "x-default" as const, path: translations.find((entry) => entry.locale === "fi")!.routePath }] : [])],
      recipe,
    };
  }

  const recipeIndex = recipeIndexes[normalizedPathname];
  if (recipeIndex && recipes.some((entry) => entry.locale === recipeIndex.locale)) {
    const availableIndexes = Object.values(recipeIndexes).filter((index) => recipes.some((entry) => entry.locale === index.locale));
    return { title: recipeIndex.title, description: recipeIndex.description, path: `${normalizedPathname}/`, language: recipeIndex.locale,
      alternates: [...availableIndexes.map((index) => ({ locale: index.locale, path: `${Object.entries(recipeIndexes).find(([, value]) => value.locale === index.locale)![0]}/` })),
        ...(availableIndexes.some((entry) => entry.locale === "fi") ? [{ locale: "x-default" as const, path: "/reseptit/" }] : [])] };
  }

  return {
    ...(staticRouteSeo[normalizedPathname as keyof typeof staticRouteSeo] ?? {
      title: "Sivua ei löytynyt | Jeesitiimi",
      description: "Pyydetty osoite ei vastannut mitään julkaistua ohjetta tai sivua.",
    }),
    path: normalizedPathname,
  };
}

export function canonicalUrlForPath(pathname: string): string {
  const canonicalPath = pathname === "/" ? "" : pathname;

  return `${siteConfig.url}${canonicalPath}`;
}

export function defaultImageUrl(): string {
  return `${siteConfig.url}${siteConfig.defaultOgImage}`;
}
