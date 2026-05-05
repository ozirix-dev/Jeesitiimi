import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { getArticleBySlug } from "@/lib/content";

type SeoData = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
};

const routeSeo: Record<string, Omit<SeoData, "path">> = {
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
};

function setMetaByName(name: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);

  if (!tag) {
    tag = document.createElement("meta");
    tag.name = name;
    document.head.append(tag);
  }

  tag.content = content;
}

function setMetaByProperty(property: string, content: string): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("property", property);
    document.head.append(tag);
  }

  tag.content = content;
}

function setCanonical(url: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.append(link);
  }

  link.href = url;
}

function getSeoData(pathname: string): SeoData {
  const articleMatch = pathname.match(/^\/articles\/([^/]+)$/);

  if (articleMatch) {
    const article = getArticleBySlug(articleMatch[1]);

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
    ...(routeSeo[pathname] ?? {
      title: "Sivua ei löytynyt | Jeesitiimi",
      description: "Pyydetty osoite ei vastannut mitään julkaistua ohjetta tai sivua.",
    }),
    path: pathname,
  };
}

export function SeoMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeoData(pathname);
    const canonicalPath = seo.path === "/" ? "" : seo.path;
    const canonicalUrl = `${siteConfig.url}${canonicalPath}`;
    const imageUrl = `${siteConfig.url}${siteConfig.defaultOgImage}`;

    document.title = seo.title;
    setMetaByName("description", seo.description);
    setMetaByName("twitter:card", "summary_large_image");
    setMetaByName("twitter:title", seo.title);
    setMetaByName("twitter:description", seo.description);
    setMetaByName("twitter:image", imageUrl);
    setMetaByProperty("og:locale", siteConfig.locale);
    setMetaByProperty("og:site_name", siteConfig.name);
    setMetaByProperty("og:type", seo.type ?? "website");
    setMetaByProperty("og:title", seo.title);
    setMetaByProperty("og:description", seo.description);
    setMetaByProperty("og:url", canonicalUrl);
    setMetaByProperty("og:image", imageUrl);
    setCanonical(canonicalUrl);
  }, [pathname]);

  return null;
}
