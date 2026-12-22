import type { ReactNode } from "react";
import type { Page } from "../../lib/catalog";
import { SiteHeader } from "../../components/navigation/SiteHeader";
import { SiteFooter } from "../../components/navigation/SiteFooter";
export function RootLayout({ p, pages, children }: { p: Page; pages: Page[]; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip">
        {p.lang === "fi" ? "Siirry sisältöön" : "Skip to content"}
      </a>
      <SiteHeader p={p} pages={pages} />
      <main id="main">{children}</main>
      <SiteFooter lang={p.lang} />
    </>
  );
}
