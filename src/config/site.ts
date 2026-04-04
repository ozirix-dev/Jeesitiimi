export const siteConfig = {
  name: "Jeesitiimi",
  tagline: "Pieni tiedostopohjainen julkaisurunko",
  titleTemplate: "%s | Jeesitiimi",
  defaultTitle: "Jeesitiimi | Pieni tiedostopohjainen julkaisu- ja blogirunko",
  description:
    "Jeesitiimi on pieni tiedostopohjainen julkaisu- ja blogirunko, joka voidaan rakentaa Gitistä Cloudflare Pagesiin.",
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
