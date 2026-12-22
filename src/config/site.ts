export const siteConfig = {
  name: "Jeesitiimi",
  url: "https://jeesitiimi.com",
  defaultOgImage: "/images/og-default.svg",
};
export type Lang = "fi" | "en";
export const paths = {
  fi: {
    home: "/",
    courses: "/kurssit",
    guides: "/articles",
    glossary: "/sanasto",
    search: "/search",
    about: "/about",
    contact: "/contact",
    privacy: "/tietosuoja",
    start: "/miten-apu-etenee",
    error: "/404",
  },
  en: {
    home: "/en/",
    courses: "/en/courses",
    guides: "/en/guides",
    glossary: "/en/glossary",
    search: "/en/search",
    about: "/en/about",
    contact: "/en/contact",
    privacy: "/en/privacy",
    start: "/en/start",
    error: "/en/404",
  },
};
export const labels = {
  fi: {
    home: "Etusivu",
    courses: "Kurssit",
    guides: "Oppaat",
    glossary: "Sanasto",
    search: "Haku",
    about: "Tietoa",
    contact: "Palaute",
    privacy: "Tietosuoja",
    start: "Mistä aloitan?",
    error: "Sivua ei löytynyt",
  },
  en: {
    home: "Home",
    courses: "Courses",
    guides: "Guides",
    glossary: "Glossary",
    search: "Search",
    about: "About",
    contact: "Feedback",
    privacy: "Privacy",
    start: "Where do I start?",
    error: "Page not found",
  },
};
export const courses = [
  {
    id: "local",
    englishReady: true,
    tech: "Windows · VS Code · Git",
    order: ["folder", "editor", "html", "git", "compare", "repair"],
    fi: [
      "oma-verkkosivu",
      "Oma verkkosivu Windowsissa",
      "Tee ensimmäinen HTML-sivusi ja opi tallentamaan sen eri versiot Gitillä.",
    ],
    en: [
      "first-website",
      "Your first website on Windows",
      "Build a simple HTML page and keep track of changes with Git.",
    ],
  },
  {
    id: "publish",
    englishReady: true,
    tech: "GitHub · Cloudflare",
    order: ["prepare", "github", "pages", "review", "deploy", "recover"],
    fi: [
      "verkkoon",
      "Verkkosivu julki",
      "Vie oma sivusi GitHubiin, julkaise se Cloudflarella ja opi päivittämään sivustoa.",
    ],
    en: [
      "publish",
      "Publish your website",
      "Send your site to GitHub, publish it with Cloudflare and learn to ship updates.",
    ],
  },
];
export const coursePath = (lang: Lang, c: (typeof courses)[number]) => paths[lang].courses + "/" + c[lang][0];
export const languages: Lang[] = ["fi", "en"];
