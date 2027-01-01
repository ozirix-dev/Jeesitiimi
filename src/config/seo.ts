import type { Page } from "../lib/catalog";
import { siteConfig, type Lang } from "./site";
import { wikiLabels } from "./wiki";
export function canonical(path: string) {
  return siteConfig.url + (path === "/" ? "" : path);
}

type Copy = [title: string, description: string];
const sections: Partial<Record<Page["type"], Record<Lang, Copy>>> = {
  home: {
    fi: [
      "Maksuttomat IT-kurssit ja tietokoneohjeet suomeksi",
      "Opi käyttämään Windowsia, Gitiä ja GitHubia. Tee oma verkkosivu ja julkaise se Cloudflarella. Opiskele verkossa suomeksi tai englanniksi ilman kirjautumista.",
    ],
    en: [
      "Free IT courses and computer guides in English and Finnish",
      "Learn Windows, Git and GitHub, build a website and publish it with Cloudflare. Study online at your own pace without signing in.",
    ],
  },
  courses: {
    fi: [
      "IT-verkkokurssit aloittelijasta ammattilaistasolle",
      "Valitse maksuton kurssi. Aloita ensimmäisestä verkkosivusta tai harjoittele Pythonia, Dockeria ja palveluiden ylläpitoa käytännön projekteissa.",
    ],
    en: [
      "Free online IT courses from beginner to advanced",
      "Start with your first website or practise Python, Docker and service operations. Choose a course with hands-on exercises and a final assessment.",
    ],
  },
  guides: {
    fi: [
      "Windows-ohjeet ja tietokoneen vianmääritys",
      "Selvitä Windowsin käynnistysongelmia ja opi tekemään varmuuskopio. Suomenkieliset oppaat auttavat tunnistamaan, milloin korjaaminen kannattaa keskeyttää.",
    ],
    en: [
      "Windows guides and PC troubleshooting",
      "Troubleshoot Windows startup problems, learn how to back up your files and recognise when to stop a repair to protect your data.",
    ],
  },
  glossary: {
    fi: [
      "IT-sanasto suomeksi ja englanniksi",
      "Tarkista, mitä Gitin, verkkosivujen ja ohjelmistokehityksen käsitteet tarkoittavat. Näet suomenkielisen selityksen ja englanninkielisen termin rinnakkain.",
    ],
    en: [
      "English–Finnish IT glossary",
      "Find the Finnish equivalent of an English technical term and read a short explanation covering Git, web development or service operations.",
    ],
  },
  wiki: {
    fi: [
      "Jeesitiimi Wiki – tietotekniikan käsitteet suomeksi ja englanniksi",
      "Selaa kaksikielistä tietosanakirjaa. Jokainen käsite antaa lyhyen määritelmän, käytännön esimerkin, yleisimmät virhekäsitykset ja lähteet.",
    ],
    en: [
      "Jeesitiimi Wiki – computing concepts in English and Finnish",
      "Browse a bilingual encyclopaedia. Each concept gives a short definition, a practical example, the most common misconceptions and sources.",
    ],
  },
  "wiki-concept": {
    fi: ["Käsite", "Käsitteen määritelmä, esimerkki ja lähteet."],
    en: ["Concept", "Definition, example and sources for the concept."],
  },
  start: {
    fi: [
      "Mistä aloitan tietotekniikan opiskelun?",
      "Löydä taitoihisi sopiva omaehtoinen verkkokurssi tai siirry suoraan Windows-ongelman ratkaisuun.",
    ],
    en: [
      "Where to start learning IT",
      "Choose a first course based on what you know or find a practical guide for a Windows problem.",
    ],
  },
  about: {
    fi: [
      "Tietoa Jeesitiimin maksuttomasta verkko-opetuksesta",
      "Tutustu suomeksi ja englanniksi toimivaan oppimisympäristöön, sen ylläpitäjään ja tapaan opiskella itsenäisesti eri puolilla Suomea.",
    ],
    en: [
      "About Jeesitiimi and its free online courses",
      "Meet the maintainer and learn how to study IT independently in Finland and elsewhere in English or Finnish.",
    ],
  },
  contact: {
    fi: [
      "Palaute kursseista ja oppaista",
      "Ilmoita virheestä kurssilla tai oppaassa. Katso, mitkä tiedot auttavat korjaamaan ohjetta ja mitä ei pidä lähettää sähköpostissa.",
    ],
    en: [
      "Course and guide feedback",
      "Report an issue with a lesson or guide. Check what information helps us reproduce a problem and what to leave out of email.",
    ],
  },
  privacy: {
    fi: [
      "Tietosuoja ja opiskelun tallennus",
      "Lue, miten eteneminen tallennetaan selaimeen, miten voit poistaa sen ja miten Jeesitiimi käsittelee palautetta.",
    ],
    en: [
      "Privacy and saved study progress",
      "Learn where progress is stored, how to clear it and how Jeesitiimi handles feedback.",
    ],
  },
};
export function searchMetadata(page: Page): Copy {
  const title =
    page.type === "lesson" && page.course ? page.title + " · " + page.course[page.lang][1] : page.title;
  if (page.type === "wiki-concept") {
    // Several concepts share their spelling across languages (DNS, HTTP, TTL).
    // A localised label keeps every title unique without changing the H1.
    const label = wikiLabels[page.lang].termOf;
    return [title + " · " + label, page.description];
  }
  return sections[page.type]?.[page.lang] ?? [title, page.description];
}

const provider = {
  "@type": "Organization",
  "@id": siteConfig.url + "/#organization",
  name: siteConfig.name,
  url: siteConfig.url,
};
export function structuredData(page: Page, pages: Page[]) {
  const context = "https://schema.org";
  const url = canonical(page.path);
  if (page.type === "home")
    return {
      "@context": context,
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
      inLanguage: ["fi", "en"],
      publisher: { ...provider, areaServed: { "@type": "Country", name: "Finland" } },
    };
  if (page.type === "courses") {
    const items = pages.filter((item) => item.lang === page.lang && item.type === "course");
    if (!items.length) return;
    return {
      "@context": context,
      "@type": "ItemList",
      url,
      numberOfItems: items.length,
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: canonical(item.path),
      })),
    };
  }
  if (page.type === "course")
    return {
      "@context": context,
      "@type": "Course",
      url,
      name: page.title,
      description: page.description,
      inLanguage: page.lang,
      isAccessibleForFree: true,
      provider,
      hasPart: pages
        .filter((item) => item.type === "lesson" && item.course === page.course && item.lang === page.lang)
        .map((item) => ({ "@type": "LearningResource", name: item.title, url: canonical(item.path) })),
    };
  if (page.type === "wiki-concept" && page.wiki) {
    const siblings = pages.filter(
      (item) => item.type === "wiki-concept" && item.lang === page.lang,
    );
    return {
      "@context": context,
      "@type": "DefinedTerm",
      "@id": url + "#term",
      name: page.title,
      description: page.wiki.summary,
      url,
      inLanguage: page.lang,
      dateModified: page.wiki.reviewedAt.slice(0, 10),
      termCode: page.wiki.slug,
      ...(page.wiki.synonyms.length ? { alternateName: page.wiki.synonyms } : {}),
      ...(page.wiki.sources.length
        ? { citation: page.wiki.sources.map((source) => ({ "@type": "CreativeWork", name: source.title, url: source.url })) }
        : {}),
      // The set makes the article discoverable as part of the whole wiki.
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        "@id": canonical(page.lang === "fi" ? "/wiki" : "/en/wiki") + "#terms",
        name: "Jeesitiimi Wiki",
        url: canonical(page.lang === "fi" ? "/wiki" : "/en/wiki"),
        numberOfItems: siblings.length,
      },
    };
  }
  if (page.type === "wiki") {
    const items = pages.filter((item) => item.type === "wiki-concept" && item.lang === page.lang);
    return {
      "@context": context,
      "@type": "DefinedTermSet",
      "@id": url + "#terms",
      name: "Jeesitiimi Wiki",
      url,
      inLanguage: page.lang,
      numberOfItems: items.length,
      hasDefinedTerm: items.map((item) => ({
        "@type": "DefinedTerm",
        name: item.title,
        url: canonical(item.path),
      })),
    };
  }
}
