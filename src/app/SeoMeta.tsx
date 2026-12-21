import { canonical } from "../config/seo";
import { siteConfig } from "../config/site";
import { otherLanguage, type Page } from "../lib/catalog";
export function SeoMeta({ page: p, pages }: { page: Page; pages: Page[] }) {
  const other = otherLanguage(p, pages);
  const title = p.title + " | Jeesitiimi";
  const image = canonical(siteConfig.defaultOgImage);
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={p.description} />
      {p.type === "error" || p.type === "search" ? (
        <meta name="robots" content="noindex" />
      ) : (
        <link rel="canonical" href={canonical(p.path)} />
      )}
      {other &&
        p.type !== "error" &&
        [p, other].map((o) => (
          <link key={o.lang} rel="alternate" hrefLang={o.lang} href={canonical(o.path)} />
        ))}
      <meta property="og:locale" content={p.lang === "fi" ? "fi_FI" : "en_GB"} />
      <meta property="og:site_name" content="Jeesitiimi" />
      <meta property="og:type" content={p.html ? "article" : "website"} />
      <meta property="og:title" content={title} />
      <meta property="og:url" content={canonical(p.path)} />
      <meta property="og:image" content={image} />
      <meta property="og:description" content={p.description} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={p.description} />
      <meta name="twitter:image" content={image} />
    </>
  );
}
