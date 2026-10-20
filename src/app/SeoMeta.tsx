import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { canonicalUrlForPath, defaultImageUrl, resolveSeoData } from "@/config/seo";
import { siteContent } from "@/generated/content.generated";
import { recipeJsonLd } from "@/features/recipes/schema";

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

function setAlternates(alternates: Array<{ locale: string; path: string }> = []): void {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((tag) => tag.remove());
  for (const alternate of alternates) {
    const link = document.createElement("link");
    link.rel = "alternate";
    link.hreflang = alternate.locale;
    link.href = canonicalUrlForPath(alternate.path);
    document.head.append(link);
  }
}

export function SeoMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = resolveSeoData(pathname, siteContent.articles, siteContent.recipes);
    const canonicalUrl = canonicalUrlForPath(seo.path);
    const imageUrl = defaultImageUrl();

    document.title = seo.title;
    document.documentElement.lang = seo.language ?? "fi";
    setMetaByName("description", seo.description);
    setMetaByName("twitter:card", "summary_large_image");
    setMetaByName("twitter:title", seo.title);
    setMetaByName("twitter:description", seo.description);
    setMetaByName("twitter:image", imageUrl);
    setMetaByProperty("og:locale", seo.language ? { fi: "fi_FI", en: "en_US", sv: "sv_SE", th: "th_TH" }[seo.language] : siteConfig.locale);
    setMetaByProperty("og:site_name", siteConfig.name);
    setMetaByProperty("og:type", seo.type ?? "website");
    setMetaByProperty("og:title", seo.title);
    setMetaByProperty("og:description", seo.description);
    setMetaByProperty("og:url", canonicalUrl);
    setMetaByProperty("og:image", imageUrl);
    setCanonical(canonicalUrl);
    setAlternates(seo.alternates);
    document.getElementById("recipe-jsonld")?.remove();
    if (seo.recipe) {
      const script = document.createElement("script");
      script.id = "recipe-jsonld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(recipeJsonLd(seo.recipe));
      document.head.append(script);
    }
  }, [pathname]);

  return null;
}
