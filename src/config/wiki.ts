import type { Lang } from "./site";

/**
 * Wiki concept taxonomy. One stable id per topic; both languages share the id.
 * The list follows the content areas agreed in the 2027 wiki roadmap.
 */
export const wikiTopics = [
  { id: "windows-linux-macos", fi: "Windows, Linux ja macOS", en: "Windows, Linux and macOS" },
  { id: "android-iphone", fi: "Android ja iPhone", en: "Android and iPhone" },
  { id: "computers", fi: "Tietokoneet ja komponentit", en: "Computers and components" },
  { id: "internet", fi: "Internet ja verkkotekniikka", en: "Internet and networking" },
  { id: "email-browsers", fi: "Sähköposti ja selaimet", en: "Email and browsers" },
  { id: "microsoft-365", fi: "Microsoft 365, Word, Excel ja PowerPoint", en: "Microsoft 365, Word, Excel and PowerPoint" },
  { id: "google-workspace", fi: "Google Workspace", en: "Google Workspace" },
  { id: "social-media", fi: "Sosiaalinen media", en: "Social media" },
  { id: "wordpress-shopify", fi: "WordPress, WooCommerce ja Shopify", en: "WordPress, WooCommerce and Shopify" },
  { id: "digital-marketing", fi: "Digimarkkinointi ja SEO", en: "Digital marketing and SEO" },
  { id: "ai", fi: "Tekoälypalvelut", en: "AI services" },
  { id: "security-privacy", fi: "Tietoturva ja tietosuoja", en: "Security and privacy" },
  { id: "programming", fi: "Ohjelmointi", en: "Programming" },
  { id: "git-github", fi: "Git ja GitHub", en: "Git and GitHub" },
  { id: "cloud", fi: "Pilvipalvelut", en: "Cloud services" },
  { id: "databases", fi: "Tietokannat", en: "Databases" },
  { id: "automation", fi: "Automaatio", en: "Automation" },
  { id: "troubleshooting", fi: "Huolto ja ongelmanratkaisu", en: "Maintenance and troubleshooting" },
] as const;

export type WikiTopicId = (typeof wikiTopics)[number]["id"];
export const wikiTopicIds = wikiTopics.map((topic) => topic.id) as [WikiTopicId, ...WikiTopicId[]];

export const wikiLevels = ["beginner", "intermediate", "advanced"] as const;
export type WikiLevel = (typeof wikiLevels)[number];

export const wikiLevelLabels: Record<WikiLevel, Record<Lang, string>> = {
  beginner: { fi: "Aloittelija", en: "Beginner" },
  intermediate: { fi: "Jatkotaso", en: "Intermediate" },
  advanced: { fi: "Ammattilainen", en: "Advanced" },
};

export const wikiLevelDescriptions: Record<WikiLevel, Record<Lang, string>> = {
  beginner: {
    fi: "Käsite, joka pitää tuntea ennen ensimmäistä harjoitusta.",
    en: "A concept you need before your first exercise.",
  },
  intermediate: {
    fi: "Käsite, joka ratkaisee käytännön työn ongelmia.",
    en: "A concept that solves problems in day-to-day work.",
  },
  advanced: {
    fi: "Käsite, joka erottaa ammattilaisen satunnaisesta tekijästä.",
    en: "A concept that separates professional practice from guesswork.",
  },
};

export const wikiLabels = {
  fi: {
    index: "Wiki",
    indexTitle: "Jeesitiimi Wiki",
    indexLead:
      "Kaksikielinen tietosanakirja tietotekniikan käsitteille. Jokainen artikkeli kertoo lyhyen määritelmän, käytännön esimerkin ja yleisimmät virhekäsitykset.",
    browse: "Selaa käsitteitä",
    all: "Kaikki käsitteet",
    letters: "Aakkosellinen hakemisto",
    topics: "Aihealueet",
    levels: "Sisältötasot",
    synonyms: "Synonyymit",
    related: "Aiheeseen liittyvät käsitteet",
    courses: "Kurssit ja oppaat, joissa käsite esiintyy",
    sources: "Lähteet",
    reviewed: "Tarkistettu",
    contents: "Sisällysluettelo",
    search: "Etsi käsitettä",
    searchPlaceholder: "Kokeile ”nimipalvelu” tai ”merge conflict”",
    noResults: "Ei osumia. Kokeile lyhyempää hakusanaa.",
    results: "osumaa",
    emptyTopic: "Tässä aihealueessa ei ole vielä käsitteitä.",
    count: "käsitettä",
    back: "Kaikki käsitteet",
    readingTime: "min lukuaikaa",
    sections: "osiota",
    words: "sanaa",
    freeCourse: "Maksuton kurssi",
    termOf: "Käsite",
    draftNotice: "Luonnos",
  },
  en: {
    index: "Wiki",
    indexTitle: "Jeesitiimi Wiki",
    indexLead:
      "A bilingual encyclopaedia of computing concepts. Every article gives a short definition, a practical example and the most common misconceptions.",
    browse: "Browse concepts",
    all: "All concepts",
    letters: "Alphabetical index",
    topics: "Topics",
    levels: "Difficulty levels",
    synonyms: "Synonyms",
    related: "Related concepts",
    courses: "Courses and guides that use this concept",
    sources: "Sources",
    reviewed: "Reviewed",
    contents: "Contents",
    search: "Search concepts",
    searchPlaceholder: "Try “nameserver” or “merge conflict”",
    noResults: "No matches. Try a shorter search term.",
    results: "results",
    emptyTopic: "No concepts in this topic yet.",
    count: "concepts",
    back: "All concepts",
    readingTime: "min read",
    sections: "sections",
    words: "words",
    freeCourse: "Free course",
    termOf: "Concept",
    draftNotice: "Draft",
  },
} as const;

/** Stable route for a concept article in either language. */
export function wikiPath(lang: Lang, id: string) {
  return (lang === "fi" ? "/wiki/" : "/en/wiki/") + id;
}

export function wikiIndexPath(lang: Lang) {
  return lang === "fi" ? "/wiki" : "/en/wiki";
}

/** Transliteration used for heading ids inside an article. */
export function headingId(text: string) {
  return text
    .toLowerCase()
    .replaceAll("ä", "a")
    .replaceAll("ö", "o")
    .replaceAll("å", "a")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
