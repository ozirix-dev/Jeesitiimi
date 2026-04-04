import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { siteConfig } from "@/config/site";

export function SiteHeader() {
  const brandMark = siteConfig.name.trim().charAt(0).toUpperCase();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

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
        <button
          type="button"
          className="site-header__menu-button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label={menuOpen ? "Sulje valikko" : "Avaa valikko"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="site-header__menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Valikko</span>
        </button>
        <nav
          id="site-navigation"
          aria-label="Päänavigaatio"
          className={menuOpen ? "site-nav site-nav--open" : "site-nav"}
        >
          {siteConfig.navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className="site-nav__link"
              end={item.to === "/"}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
