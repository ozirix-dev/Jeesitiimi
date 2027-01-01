import { paths, labels, type Lang } from "../../config/site";
import { otherLanguage, type Page } from "../../lib/catalog";
export function Logo({ lang }: { lang: Lang }) {
  return (
    <a className="logo" href={paths[lang].home}>
      <img src="/favicon.svg" width="38" height="38" alt="" />
      Jeesitiimi
    </a>
  );
}
export function SiteHeader({ p, pages }: { p: Page; pages: Page[] }) {
  const l = p.lang,
    fi = l === "fi",
    t = labels[l],
    url = paths[l],
    alt = otherLanguage(p, pages);
  const active =
    p.type === "lesson" || p.type === "course"
      ? "courses"
      : p.type === "article"
        ? "guides"
        : p.type === "wiki" || p.type === "wiki-concept"
          ? "wiki"
          : p.type;
  const links = (["home", "courses", "guides", "glossary", "wiki"] as const).map((k) => (
    <a key={k} href={url[k]} aria-current={active === k ? "page" : undefined}>
      {t[k]}
    </a>
  ));
  return (
    <header>
      <div className="wrap bar">
        <Logo lang={l} />
        <nav id="menu">{links}</nav>
        <div className="utilities">
          <a className="search-link" href={url.search} aria-label={t.search}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="10" cy="10" r="7" />
              <path d="m15 15 6 6" />
            </svg>
            <span>{t.search}</span>
          </a>
          {alt ? (
            <div className="language">
              {(["fi", "en"] as Lang[]).map((k) =>
                k === l ? (
                  <b key={k}>{k.toUpperCase()}</b>
                ) : (
                  <a
                    key={k}
                    hrefLang={k}
                    lang={k}
                    aria-label={k === "fi" ? "FI – Suomi" : "EN – English"}
                    href={alt.path}
                  >
                    {k.toUpperCase()}
                  </a>
                ),
              )}
            </div>
          ) : (
            <details className="missing">
              <summary>{fi ? "FI" : "EN"}</summary>
              <div>
                {fi ? "Englanninkielistä versiota ei vielä ole." : "Finnish version unavailable."}{" "}
                <a href={fi ? "/en/" : "/"}>{fi ? "English home" : "Etusivu"}</a>
              </div>
            </details>
          )}
        </div>
        <details className="compact-menu">
          <summary>{fi ? "Valikko" : "Menu"}</summary>
          <nav>{links}</nav>
        </details>
      </div>
    </header>
  );
}
