import { Outlet } from "react-router-dom";
import { SiteFooter } from "@/components/navigation/SiteFooter";
import { SiteHeader } from "@/components/navigation/SiteHeader";

export function RootLayout() {
  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">
        Siirry sisältöön
      </a>
      <SiteHeader />
      <main id="main-content" className="site-main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}
