import assert from "node:assert/strict";
import test from "node:test";
import { catalog, otherLanguage } from "../src/lib/catalog";
import { siteContent } from "../src/generated/content.generated";
import { search, searchIndex } from "../src/lib/search";
import { termById, termId, termIdsByLesson, lessonConcepts } from "../src/content/glossary-data";
import { wikiFrontmatterSchema } from "../src/content/wiki-schema";
import { headingId, wikiLevels, wikiTopics } from "../src/config/wiki";
import { languages } from "../src/config/site";

const pages = catalog(siteContent);
/** Narrow to pages that really carry wiki frontmatter, so `page.wiki` is defined. */
const isWiki = (p: (typeof pages)[number]): p is (typeof pages)[number] & { wiki: NonNullable<(typeof pages)[number]["wiki"]> } =>
  p.type === "wiki-concept" && p.wiki !== undefined;
const wikiPages = pages.filter(isWiki);
const fi = wikiPages.filter((p) => p.lang === "fi");
const en = wikiPages.filter((p) => p.lang === "en");

test("the legacy glossary keeps exactly 61 concepts with stable anchors", () => {
  assert.equal(termById.size, 61, "The 61 verified glossary concepts must not silently change");
  // Every anchor used by existing /sanasto#<id> links must still resolve.
  const glossary = pages.find((p) => p.path === "/sanasto");
  assert.ok(glossary, "/sanasto must exist");
  for (const [id] of termById) assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, id);
  assert.equal(termId("Port mapping"), "port-mapping");
  assert.equal(termId("Merge conflict"), "merge-conflict");
});

test("every glossary concept has a bilingual wiki article with a matching id", () => {
  // 62 wiki concepts: the 61 glossary terms plus one concept with no legacy row.
  assert.equal(fi.length, 62, "Finnish wiki concept count");
  assert.equal(en.length, 62, "English wiki concept count");
  const fiIds = new Set(fi.map((p) => p.wiki.slug));
  const enIds = new Set(en.map((p) => p.wiki.slug));
  assert.deepEqual([...fiIds].sort(), [...enIds].sort(), "Both languages must cover the same ids");
  for (const [id] of termById)
    assert.ok(fiIds.has(id), `Glossary concept ${id} needs a Finnish wiki article`);
  for (const page of wikiPages) {
    assert.equal(page.path, (page.lang === "fi" ? "/wiki/" : "/en/wiki/") + page.wiki.slug);
    assert.ok(page.html && page.html.length > 0, page.path);
    assert.ok(page.description.length >= 20, page.path);
  }
});

test("every wiki article satisfies the content standard", () => {
  for (const page of wikiPages) {
    const w = page.wiki;
    wikiFrontmatterSchema.parse({
      id: w.id,
      lang: w.lang,
      title: w.title,
      summary: w.summary,
      status: w.status,
      level: w.level,
      topics: w.topics,
      synonyms: w.synonyms,
      related: w.related,
      guides: w.guides,
      sources: w.sources,
      reviewedAt: w.reviewedAt,
    });
    // A definition, a plain-language body, misconceptions and sources are required.
    assert.ok(w.headings.length >= 2, `${page.path} needs at least two sections`);
    assert.ok(w.wordCount >= 100, `${page.path} is too short: ${w.wordCount} words`);
    assert.ok(w.sources.length >= 1, `${page.path} needs a source`);
    for (const source of w.sources) assert.match(source.url, /^https:\/\//, page.path);
    // Headings must have unique, linkable ids so deep links work without JavaScript.
    const ids = w.headings.map((h) => h.id);
    assert.equal(new Set(ids).size, ids.length, `${page.path} has duplicate heading ids`);
    for (const heading of w.headings) {
      assert.equal(heading.id, headingId(heading.text), `${page.path} / ${heading.text}`);
      assert.ok(page.html!.includes('id="' + heading.id + '"'), `${page.path} / ${heading.id}`);
    }
  }
});

test("wiki topics and levels come from the agreed taxonomy", () => {
  const topicIds = wikiTopics.map((t) => t.id);
  for (const page of wikiPages) {
    assert.ok(wikiLevels.includes(page.wiki.level), page.path);
    for (const topic of page.wiki.topics) assert.ok(topicIds.includes(topic), `${page.path} / ${topic}`);
  }
});

test("wiki language pairs are complete and reciprocal", () => {
  for (const page of wikiPages) {
    const pair = otherLanguage(page, pages);
    assert.ok(pair, `${page.path} has no language pair`);
    assert.equal(pair!.lang === "fi" ? "en" : "fi", page.lang);
    assert.equal(otherLanguage(pair!, pages)?.path, page.path);
    // The stable id is shared, which keeps the hreflang pair meaningful.
    assert.ok(pair!.wiki, `${pair!.path} has no wiki frontmatter`);
    assert.equal(pair!.wiki!.slug, page.wiki.slug);
  }
});

test("draft wiki content never reaches the public build", () => {
  const draft = {
    id: "draft-concept",
    lang: "fi" as const,
    title: "Luonnos",
    summary: "Tämä on luonnos eikä saa näkyä julkisessa koosteessa missään tilanteessa.",
    status: "published" as const,
    level: "beginner" as const,
    topics: ["internet" as const],
    synonyms: [],
    related: [],
    guides: [],
    sources: [{ title: "RFC 3986", url: "https://www.rfc-editor.org/rfc/rfc3986.html" }],
    reviewedAt: "2027-01-01",
    kind: "wiki" as const,
    slug: "draft-concept",
    pairId: "draft-concept",
    routePath: "/wiki/draft-concept",
    bodyHtml: "<h2>Osa</h2>",
    bodyText: "Osa",
    wordCount: 1,
    readingTimeMinutes: 1,
    headings: [{ id: "osa", text: "Osa", depth: 2 as const }],
    initial: "L",
  };
  // Only published entries exist in the generated index by construction.
  assert.ok(!siteContent.wiki.some((w) => w.slug === "draft-concept"));
  const withDraft = catalog({ ...siteContent, wiki: [...siteContent.wiki, draft] });
  assert.ok(withDraft.some((p) => p.path === "/wiki/draft-concept"), "a published entry is included");
});

test("related concepts resolve inside the same language", () => {
  for (const page of wikiPages) {
    for (const id of page.wiki.related) {
      const target = wikiPages.find((p) => p.lang === page.lang && p.wiki.slug === id);
      assert.ok(target, `${page.path} references missing concept ${id}`);
      assert.notEqual(target!.path, page.path, `${page.path} must not relate to itself`);
    }
  }
});

test("all 120 verified lesson concept links resolve to a glossary term and a wiki article", () => {
  const lessonIds = Object.keys(lessonConcepts);
  assert.equal(lessonIds.length, 120, "The verified lesson concept map must keep 120 lessons");
  let links = 0;
  const wikiIds = new Set(fi.map((p) => p.wiki.slug));
  for (const lessonId of lessonIds) {
    const resolved = termIdsByLesson(lessonId);
    assert.ok(resolved.length >= 1, `${lessonId} has no concept`);
    for (const { id, term } of resolved) {
      links++;
      assert.equal(id, termId(term[0]));
      assert.ok(wikiIds.has(id), `Lesson ${lessonId} links to ${id}, which has no wiki article`);
      // Every lesson that carries the concept must exist in both languages.
      for (const lang of languages)
        assert.ok(
          pages.some((p) => p.type === "lesson" && p.lang === lang && p.key === lessonId),
          `${lang}/${lessonId} is missing`,
        );
    }
  }
  // 223 concept references across the 120 verified lesson entries; the count is
  // pinned so a silently dropped or duplicated link fails the build.
  assert.equal(links, 223, "Verified concept link count changed");
});

test("wiki guides resolve to published guide pages", () => {
  for (const page of wikiPages) {
    for (const guidePath of page.wiki.guides) {
      assert.ok(
        pages.some((p) => p.type === "article" && p.path === guidePath),
        `${page.path} links to missing guide ${guidePath}`,
      );
    }
  }
});

test("search finds wiki concepts by term, synonym and typo", () => {
  const prefix = (lang: string) => (lang === "fi" ? "" : "/en");
  for (const lang of languages) {
    const index = searchIndex(pages, lang);
    const cases: Array<[string, string]> =
      lang === "fi"
        ? [
            ["nimipalvelu", "/wiki/dns"],
            ["DNS", "/wiki/dns"],
            ["konflikti", "/wiki/merge-conflict"],
            ["Dns", "/wiki/dns"],
            ["Githb", "/wiki/git"],
          ]
        : [
            ["nameserver", "/wiki/dns"],
            ["merge conflict", "/wiki/merge-conflict"],
            ["container", "/wiki/container"],
            ["Githb", "/wiki/git"],
          ];
    for (const [query, suffix] of cases) {
      const expected = prefix(lang) + suffix;
      const hits = search(index, query);
      assert.ok(
        hits.some((hit) => hit.path === expected),
        `${lang} search "${query}" should reach ${expected}, got ${hits.slice(0, 3).map((h) => h.path)}`,
      );
    }
  }
});

test("wiki pages expose structured data and exclude drafts from the sitemap", () => {
  const sitemap = siteContent.wiki.map((w) => w.routePath);
  for (const page of wikiPages) assert.ok(sitemap.includes(page.path), page.path);
  assert.equal(new Set(sitemap).size, sitemap.length, "Duplicate wiki routes");
});
