import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { siteContent } from "../src/generated/content.generated";
import { catalog, otherLanguage } from "../src/lib/catalog";
import { canonical } from "../src/config/seo";

const pages = catalog(siteContent);
const htmlByPath = new Map(
  pages.map((p) => [
    p.path,
    readFileSync("dist" + p.path + (p.path.endsWith("/") ? "index.html" : ".html"), "utf8"),
  ]),
);
function verifyURL(source: string, url: string) {
  const [route, anchor] = url.split("#");
  const target = route.split("?")[0] || source;
  const html = htmlByPath.get(target);
  const context = source + " -> " + url;
  if (!html) {
    assert.ok(
      !anchor && /^\/(?:assets\/|images\/|[\w-]+\.svg$)/.test(target) && existsSync("dist" + target),
      context,
    );
  } else if (anchor) assert.ok(html.includes('id="' + anchor + '"'), context);
}
for (const lang of ["fi", "en"]) {
  const index = JSON.parse(readFileSync("dist/search-" + lang + ".json", "utf8"));
  for (const entry of index) {
    verifyURL("search-" + lang, entry.path);
    assert.ok(
      pages.some((p) => p.lang === lang && p.path === entry.path.split("#")[0]),
      entry.path,
    );
  }
}
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
const titles = new Set<string>();
const descriptions = new Set<string>();
let links = 0;
for (const p of pages) {
  const html = htmlByPath.get(p.path)!;
  if (p.type === "guides") {
    const articles = pages.filter((x) => x.lang === p.lang && x.type === "article");
    for (const group of ["github", "other"]) {
      const expected = articles
        .filter((a) => Boolean(a.tags?.includes("GitHub")) === (group === "github"))
        .map((a) => a.path);
      const label = group + "-guides-title";
      const sections = [...html.matchAll(
        new RegExp('<section aria-labelledby="' + label + '">([\\s\\S]*?)</section>', "g"),
      )];
      assert.equal(sections.length, 1, p.path + " " + group);
      const body = sections[0][1];
      assert.ok(body.includes('<h2 id="' + label + '">'), label);
      const links = [...body.matchAll(/<a href="([^"]+)"/g)].map((match) => match[1]);
      assert.deepEqual(links, expected, p.path + " " + group);
      // Keep representative placements independent of the source tags.
      const prefix = p.lang === "fi" ? "/articles/" : "/en/guides/";
      const costs = p.lang === "fi" ? "google-cloud-kustannukset" : "google-cloud-costs";
      const required = group === "github"
        ? ["github-main-branch-protection", "github-pat", "google-cloud-shell"]
        : [costs];
      for (const slug of required) {
        assert.ok(links.includes(prefix + slug), group + " missing " + prefix + slug);
      }
    }
  }
  if (p.type === "courses") {
    const expected = pages.filter((x) => x.lang === p.lang && x.type === "course").map((x) => x.path);
    const cards = [...html.matchAll(/<a class="course [^"]+" href="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(cards, expected, p.path);
  }
  const sourceFiles = [
    [p.course?.file, p.exercise],
    [p.solution && p.course?.solution, p.solution],
  ] as const;
  for (const [file, data] of sourceFiles) {
    if (!file) continue;
    assert.match(file, /^[a-z][a-z0-9-]*\.[a-z0-9]+(?:\.[a-z0-9]+)*$/);
    const parts = p.course?.runtime ? [file, p.course.runtime] : [file];
    const original = parts
      .map((name) => readFileSync("content/exercises/" + name + ".txt", "utf8").replaceAll("\r\n", "\n"))
      .join("\n\n");
    assert.ok(original.trim() && data === original, p.path);
    const link = [...html.matchAll(/<a [^>]+>/g)].find(([tag]) => tag.includes('download="' + file + '"'));
    const encoded = link?.[0].match(/href="data:text\/plain;charset=utf-8,([^"]*)"/)?.[1];
    assert.ok(encoded, p.path);
    assert.equal(decodeURIComponent(encoded.replaceAll("&#x27;", "'")), original, p.path);
  }
  if (p.type === "lesson") {
    assert.equal(html.match(/name="practice"/g)?.length, 3, p.path);
    assert.equal(html.match(/data-correct="true"/g)?.length, 1, p.path);
    assert.ok(html.includes("<dt>"), p.path);
    if (p.sample) assert.ok(html.includes(encodeURIComponent(p.sample)), p.path);
  }
  assert.equal(html.match(/<h1[ >]/g)?.length, 1, p.path);
  // Both menus must work before the script loads and expose the same destinations.
  const desktop = html.match(/<nav id="menu">(.+?)<\/nav>/)?.[1];
  const mobile = html.match(/<details class="compact-menu"><summary>([^<]+)<\/summary><nav>(.+?)<\/nav>/);
  assert.ok(desktop && mobile, p.path);
  assert.equal(mobile[1], p.lang === "fi" ? "Valikko" : "Menu", p.path);
  assert.equal(mobile[2], desktop, p.path);
  assert.ok(html.includes('<html lang="' + p.lang + '">'), p.path);
  assert.ok(html.includes("<main") && html.includes("</main>"), p.path);
  const exemption = /<!--email_off-->([a-z0-9._-]+@example\.invalid)<!--\/email_off-->/g;
  assert.doesNotMatch(html.replace(exemption, ""), /email_off|@example\.invalid/, p.path);
  if (p.html) assert.ok(html.replace(exemption, "$1").includes(p.html), p.path);
  // Every table must sit in the scroll wrapper. Without it a wide table breaks
  // the page, and `display:block` on the table itself desynchronises thead and
  // tbody column widths, which is exactly the layout defect this guards against.
  const tables = html.match(/<table>/g)?.length ?? 0;
  const wrapped = html.match(/<div class="table-scroll" tabindex="0"><table>/g)?.length ?? 0;
  assert.equal(wrapped, tables, p.path + " has an unwrapped table");
  const indexable = p.type !== "error" && p.type !== "search";
  assert.equal(sitemap.includes("<loc>" + canonical(p.path) + "</loc>"), indexable, p.path);
  if (indexable) assert.ok(html.includes('rel="canonical" href="' + canonical(p.path) + '"'), p.path);
  const pair = otherLanguage(p, pages);
  if (indexable) {
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && !titles.has(title), "Missing or duplicate title " + p.path);
    assert.ok(description && !descriptions.has(description), "Missing or duplicate description " + p.path);
    titles.add(title);
    descriptions.add(description);
    assert.ok(!html.includes('name="robots" content="noindex"'), p.path);
    if (pair) {
      const fallback = canonical(p.lang === "fi" ? p.path : pair.path);
      assert.ok(html.includes('hrefLang="x-default" href="' + fallback + '"'), p.path);
      assert.equal(otherLanguage(pair, pages)?.path, p.path, p.path);
    }
  } else assert.ok(html.includes('name="robots" content="noindex"'), p.path);
  const schema = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  if (p.type === "home" || p.type === "course" || p.type === "courses") {
    const entries = pages.filter((item) => item.lang === p.lang && item.type === "course");
    if (p.type !== "courses" || entries.length) {
      assert.ok(schema, p.path);
      const data = JSON.parse(schema);
      assert.equal(data["@context"], "https://schema.org");
      if (p.type === "course") {
        assert.equal(data["@type"], "Course");
        assert.equal(data.name, p.title);
        assert.equal(data.url, canonical(p.path));
        assert.equal(data.description, p.description);
        assert.equal(data.inLanguage, p.lang);
        assert.equal(data.isAccessibleForFree, true);
        assert.equal(data.provider.name, "Jeesitiimi");
        assert.deepEqual(
          data.hasPart.map((x: { url: string }) => x.url),
          pages
            .filter((item) => item.lang === p.lang && item.type === "lesson" && item.course === p.course)
            .map((item) => canonical(item.path)),
        );
      } else if (p.type === "courses") {
        assert.equal(data["@type"], "ItemList");
        assert.equal(data.numberOfItems, entries.length);
        assert.deepEqual(
          data.itemListElement,
          entries.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: canonical(item.path),
          })),
        );
      } else {
        assert.equal(data["@type"], "WebSite");
        assert.equal(data.publisher.areaServed.name, "Finland");
      }
    }
  } else if (p.type === "wiki" || p.type === "wiki-concept") {
    // The wiki exposes a DefinedTermSet on the index and a DefinedTerm per concept.
    assert.ok(schema, p.path);
    const data = JSON.parse(schema);
    assert.equal(data["@context"], "https://schema.org");
    const concepts = pages.filter((item) => item.lang === p.lang && item.type === "wiki-concept");
    if (p.type === "wiki") {
      assert.equal(data["@type"], "DefinedTermSet");
      assert.equal(data.numberOfItems, concepts.length);
      assert.deepEqual(
        data.hasDefinedTerm.map((x: { url: string }) => x.url),
        concepts.map((item) => canonical(item.path)),
      );
    } else {
      assert.equal(data["@type"], "DefinedTerm");
      assert.equal(data.name, p.title);
      assert.equal(data.url, canonical(p.path));
      assert.equal(data.inLanguage, p.lang);
      assert.equal(data.inDefinedTermSet.numberOfItems, concepts.length);
      // Sources must be real https links so a fabricated citation cannot ship.
      for (const citation of data.citation ?? []) assert.match(citation.url, /^https:\/\//);
    }
  } else assert.equal(schema, undefined, p.path);
  if (pair && p.type !== "error")
    assert.match(
      html.toLowerCase(),
      new RegExp('hreflang="' + pair.lang + '" href="' + canonical(pair.path).toLowerCase() + '"'),
    );
  for (const m of html.matchAll(/(?:href|src)="([\/#][^"]*)"/g)) {
    verifyURL(p.path, m[1]);
    links++;
  }
  assert.doesNotMatch(
    html,
    /googletagmanager|cloudflareinsights|varaa aika|etäapu on mahdollinen|maksullinen työ/i,
  );
}
console.log(pages.length + " pages, " + links + " internal references checked.");
