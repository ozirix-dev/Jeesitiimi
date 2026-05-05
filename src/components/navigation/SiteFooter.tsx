import { Link } from "react-router-dom";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__intro">
          <p className="eyebrow">Jeesitiimi</p>
          <p className="site-footer__brand">{siteConfig.name}</p>
          <p>
            Jeesitiimi julkaisee tietokonehuollon oppaita ja palvelusisältöjä, jotka auttavat selvittämään koneen
            ongelmat rauhallisesti ennen raskaita korjauksia.
          </p>
        </div>
        <div className="site-footer__stack">
          <p className="site-footer__label">Navigaatio</p>
          <div className="site-footer__links">
            {siteConfig.navigation.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </div>
          <p className="site-footer__note">Oppaat, tarkistuslistat ja palvelusisällöt samassa selkeässä julkaisupinnassa.</p>
        </div>
      </div>
    </footer>
  );
}
