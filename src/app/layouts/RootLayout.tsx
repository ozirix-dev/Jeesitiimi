import { Outlet } from "react-router-dom";
import { SeoMeta } from "@/app/SeoMeta";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { ConsentProvider } from "@/features/consent/ConsentContext";
import { ConsentManager } from "@/features/consent/ConsentManager";

export function RootLayout() {
  return (
    <ConsentProvider>
      <div className="site-shell">
        <SeoMeta />
        <a href="#main-content" className="skip-link">
          Siirry sisältöön
        </a>
        <SiteHeader />
        <main id="main-content" className="site-main">
          <Outlet />
        </main>
        <SiteFooter />
        <ConsentManager />
      </div>
    </ConsentProvider>
  );
}
