import { Link } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { useConsent } from "@/features/consent/ConsentContext";

export function SiteFooter() {
  const { openSettings } = useConsent();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__intro">
          <p className="eyebrow">Jeesitiimi</p>
          <p className="site-footer__brand">{siteConfig.name}</p>
          <p>
            Jeesitiimi julkaisee rauhallisia tietokonehuollon ohjeita: mitä voit kokeilla itse, mitä kannattaa
            varmistaa ja milloin on parempi pysähtyä.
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
          <div className="site-footer__utility-links" aria-label="Sivuston asetukset ja lakilinkit">
            {siteConfig.footerLinks.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <button type="button" className="site-footer__link-button" onClick={openSettings}>
              Evästeasetukset
            </button>
          </div>
          <p className="site-footer__note">Jos ongelma on pieni, aloita ohjeesta. Jos data voi kadota, älä kokeile sokkona.</p>
        </div>
      </div>
    </footer>
  );
}
