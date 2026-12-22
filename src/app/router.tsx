import { catalog, type Page } from "../lib/catalog";
import { siteContent } from "../generated/content.generated";
import { RootLayout } from "./layouts/RootLayout";
import { HomePage } from "../features/home/HomePage";
import { Library, Glossary } from "../features/articles/ArticlesPage";
import { Reader } from "../features/articles/ArticlePage";
import { Info } from "../features/pages/PlaceholderPages";
import { SearchPage } from "../features/search/SearchPage";
export const pages = catalog(siteContent);
export function App({ page: p }: { page: Page }) {
  const props = { p, pages };
  function body() {
    switch (p.type) {
      case "home":
      case "courses":
        return <HomePage {...props} />;
      case "article":
      case "lesson":
      case "course":
        return <Reader {...props} />;
      case "guides":
        return <Library {...props} />;
      case "glossary":
        return <Glossary p={p} />;
      case "search":
        return <SearchPage p={p} />;
      default:
        return <Info p={p} />;
    }
  }
  return <RootLayout {...props}>{body()}</RootLayout>;
}
