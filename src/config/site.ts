export const siteConfig = {
  name: "Jeesitiimi",
  tagline: "Rauhalliset ohjeet tietokonehuoltoon",
  titleTemplate: "%s | Jeesitiimi",
  defaultTitle: "Jeesitiimi | Tietokonehuollon ohjeet, varmuuskopiot ja riskirajat",
  description:
    "Jeesitiimi auttaa selvittämään Windows-koneen ongelmia rauhallisesti: mitä voi kokeilla itse, mitä pitää varmistaa ja milloin data voi olla vaarassa.",
  url: "https://jeesitiimi.com",
  locale: "fi_FI",
  defaultOgImage: "/images/og-default.svg",
  navigation: [
    { label: "Etusivu", to: "/" },
    { label: "Oppaat", to: "/articles" },
    { label: "Apupolku", to: "/miten-apu-etenee" },
    { label: "Haku", to: "/search" },
    { label: "Meistä", to: "/about" },
    { label: "Yhteys", to: "/contact" },
  ],
  footerLinks: [
    { label: "Tietosuoja", to: "/tietosuoja" },
  ],
} as const;
