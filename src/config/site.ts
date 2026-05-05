export const siteConfig = {
  name: "Jeesitiimi",
  tagline: "Tietokonehuollon opas ja palvelusisällöt",
  titleTemplate: "%s | Jeesitiimi",
  defaultTitle: "Jeesitiimi | Tietokonehuollon oppaat ja palvelusisällöt",
  description:
    "Jeesitiimi julkaisee selkeitä tietokonehuollon oppaita, palvelusisältöjä ja käytännön neuvoja Windows-koneiden ylläpitoon.",
  url: "https://jeesitiimi.com",
  locale: "fi_FI",
  defaultOgImage: "/images/og-default.svg",
  navigation: [
    { label: "Etusivu", to: "/" },
    { label: "Artikkelit", to: "/articles" },
    { label: "Haku", to: "/search" },
    { label: "Meistä", to: "/about" },
    { label: "Yhteys", to: "/contact" },
  ],
} as const;
