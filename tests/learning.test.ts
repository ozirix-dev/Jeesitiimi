import assert from "node:assert/strict";
import test from "node:test";
import { catalog, otherLanguage } from "../src/lib/catalog";
import { siteContent } from "../src/generated/content.generated";
import { search, searchIndex } from "../src/lib/search";
import { languages } from "../src/config/site";
const pages = catalog(siteContent);
const oldPaths = [
  "/",
  "/articles",
  "/miten-apu-etenee",
  "/search",
  "/about",
  "/contact",
  "/tietosuoja",
  "/articles/bitlocker-kysyy-palautusavainta",
  "/articles/chrome-paikallinen-ai-malli-pois-windowsissa",
  "/articles/pienet-windows-ongelmat-mista-aloittaa",
  "/articles/ulkoinen-levy-ei-nay-ensitarkistus",
  "/articles/windows-update-jumissa-mita-voi-kokeilla",
  "/articles/epailyttava-selainilmoitus-tai-huijausvaroitus",
  "/articles/miksi-tietokonehuolto-alkaa-perustarkistuksesta",
  "/articles/onedrive-kansio-hamaa-mita-tarkistaa",
  "/articles/varmuuskopio-ulkoiselle-levylle-ennen-huoltoa",
  "/articles/windows-ei-kaynnisty-normaalisti",
  "/articles/mita-voit-kokeilla-itse-kun-windows-kone-on-hidas",
  "/articles/levytila-loppuu-mita-voi-poistaa-ja-mita-ei",
  "/articles/milloin-tietokoneen-kanssa-pitaa-pysahtya",
  "/articles/mita-varmuuskopio-tarkoittaa-ennen-huoltoa",
];
test("21 retained addresses and complete independent courses", () => {
  for (const path of oldPaths)
    assert.ok(
      pages.some((p) => p.path === path),
      path,
    );
  for (const l of languages) {
    const local = pages.filter((p) => p.lang === l);
    assert.equal(local.filter((p) => p.type === "article").length, 14);
    assert.equal(local.filter((p) => p.type === "course").length, 2);
    for (const course of local.filter((p) => p.type === "course")) {
      const lessons = local.filter((p) => p.type === "lesson" && p.course === course.course);
      assert.deepEqual(
        lessons.map((p) => p.key),
        course.course!.order,
      );
      for (const lesson of lessons) assert.match(lesson.html!, /<details>/);
    }
  }
});
test("language pairs and shared exercise code", () => {
  const examples = (s = "") => s.match(/<pre>[\s\S]+?<\/pre>/g) ?? [];
  for (const p of pages) {
    const pair = otherLanguage(p, pages);
    assert.ok(pair, p.path);
    assert.equal(otherLanguage(pair, pages), p);
    if (p.type === "lesson") assert.deepEqual(examples(p.html), examples(pair.html));
  }
});
test("incomplete or duplicated content cannot silently ship", () => {
  const lessons = siteContent.lessons;
  assert.throws(() => catalog({ ...siteContent, lessons: lessons.slice(1) }));
  assert.throws(() => catalog({ ...siteContent, lessons: [...lessons, lessons[0]] }));
  assert.throws(() =>
    catalog({ ...siteContent, articles: [...siteContent.articles, siteContent.articles[0]] }),
  );
  const fiOnly = catalog({ ...siteContent, lessons: lessons.filter((l) => l.lang === "fi") });
  const page = fiOnly.find((p) => p.type === "lesson")!;
  assert.equal(otherLanguage(page, fiOnly), undefined);
});
const cases = {
  fi: [
    ["BitLocker", "bitlocker"],
    ["ulkoinen levy ei näy", "ulkoinen-levy"],
    ["Windows ei käynnisty", "windows-ei-kaynnisty"],
    ["levytila loppuu", "levytila-loppuu"],
    ["Windows Update jumissa", "windows-update"],
    ["OneDrive", "onedrive"],
    ["Chrome", "chrome-paikallinen"],
    ["Tee harjoituskansio", "/kansio"],
    ["Vertaa kahta versiota", "muutosten-vertailu"],
    ["Julkaise Cloudflare Pagesissa", "/cloudflare"],
    ["kone on hidas", "windows-kone-on-hidas"],
    ["levy ei näy", "ulkoinen-levy"],
    ["varmuuskopio ulkoiselle", "varmuuskopio-ulkoiselle"],
    ["uusi haara", "katselmointi"],
    ["selainilmoitus", "epailyttava"],
    ["kaynnisty", "windows-ei-kaynnisty"],
    ["haara", "sanasto"],
    ["Githb", "github"],
    ["qzx543", ""],
    ["pastakastike", ""],
  ],
  en: [
    ["BitLocker", "bitlocker"],
    ["External drive not showing up", "external-drive"],
    ["Windows will not start", "windows-startup"],
    ["Running out of disk space", "disk-space"],
    ["Windows Update", "windows-update"],
    ["OneDrive", "onedrive"],
    ["Chrome", "chrome-local-ai"],
    ["Create a practice folder", "/folder"],
    ["Compare two versions", "compare-changes"],
    ["Publish with Cloudflare", "/cloudflare"],
    ["slow PC", "slow-windows"],
    ["disk space", "disk-space"],
    ["backup", "backup-basics"],
    ["fake warnings", "browser-alert"],
    ["Git commit", "/git"],
    ["branch", "glossary"],
    ["commit", "glossary"],
    ["Githb", "github"],
    ["qzx543", ""],
    ["tiramisu", ""],
  ],
};
for (const lang of languages)
  test("search relevance " + lang, () => {
    const index = searchIndex(pages, lang);
    const failures: string[] = [];
    cases[lang].forEach(([q, target], i) => {
      const hits = search(index, q);
      if (target ? !hits.slice(0, i < 10 ? 1 : 3).some((h) => h.path.includes(target)) : hits.length > 0)
        failures.push(q + " => " + hits.slice(0, 3).map((h) => h.path));
      if (i === 1 || i === 2) assert.ok(!hits.some((h) => h.path.includes("chrome-")));
    });
    assert.deepEqual(failures, []);
  });
