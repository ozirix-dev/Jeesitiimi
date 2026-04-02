import { NavLink } from "react-router-dom";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const brandMark = siteConfig.name.trim().charAt(0).toUpperCase();

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <NavLink to="/" className="site-brand" end>
          <span className="site-brand__mark">{brandMark}</span>
          <span>
            <strong>{siteConfig.name}</strong>
            <small>{siteConfig.tagline}</small>
          </span>
        </NavLink>
        <nav aria-label="Päänavigaatio" className="site-nav">
          {siteConfig.navigation.map((item) => (
            <NavLink key={item.to} to={item.to} className="site-nav__link" end={item.to === "/"}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
