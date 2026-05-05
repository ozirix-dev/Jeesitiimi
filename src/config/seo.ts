import { siteConfig } from "./site";
import type { ArticleEntry } from "../types/content";

export type SeoData = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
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
      "Jeesitiimi julkaisee rauhallisia tietokonehuollon ohjeita, joissa tunnistetaan ensin ongelma ja pysähdytään datariskissä.",
  },
  "/contact": {
    title: "Yhteys tietokonehuoltoon | Jeesitiimi",
    description:
      "Ota yhteyttä Jeesitiimiin osoitteessa huolto@jeesitiimi.com, kun ohje ei riitä tai data voi olla vaarassa.",
  },
  "/tietosuoja": {
    title: "Tietosuoja ja turvallinen yhteydenotto | Jeesitiimi",
    description:
      "Lue mitä tietoja Jeesitiimille voi lähettää, mitä ei pidä lähettää ja miten ensimmäinen yhteydenotto pidetään turvallisena.",
  },
} satisfies Record<string, Omit<SeoData, "path">>;

function normalizePathname(pathname: string): string {
  if (pathname === "/") {
    return pathname;
  }

  return pathname.replace(/\/+$/, "");
}

export function resolveSeoData(pathname: string, articles: ArticleEntry[]): SeoData {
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
