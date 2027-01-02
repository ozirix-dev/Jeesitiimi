import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";
import { renderMarkdown } from "../scripts/render-markdown";
import { siteContent } from "../src/generated/content.generated";

test("Markdown task checkboxes retain their native state and localized accessible name", async () => {
  for (const [lang, label] of [["fi", "Tehtävän tila"], ["en", "Task status"]] as const) {
    const html = await renderMarkdown("- [ ] First\n- [x] Second", lang);
    assert.equal(
      html,
      '<ul>\n<li><input disabled="" type="checkbox" aria-label="' + label +
        '"> First</li>\n<li><input checked="" disabled="" type="checkbox" aria-label="' +
        label + '"> Second</li>\n</ul>\n',
    );
  }
});

test("Markdown rendering leaves author-supplied checkboxes and code examples untouched", async () => {
  const active = '<input type="checkbox" aria-label="Custom choice">';
  const disabled = '<input type="checkbox" disabled aria-label="Custom status" checked>';
  const source = active + "\n\n" + disabled + "\n\n```html\n<input type=\"checkbox\">\n```";
  const html = await renderMarkdown(source, "en");
  assert.ok(html.includes(active));
  assert.ok(html.includes(disabled));
  assert.ok(html.includes('&lt;input type=&quot;checkbox&quot;&gt;'));
  assert.doesNotMatch(html, /aria-hidden|Task status/);
});

test("Markdown renderer keeps scrollable examples and tables", async () => {
  const html = await renderMarkdown("```js\n42\n```\n\n| A | B |\n| --- | --- |\n| 1 | 2 |", "fi");
  assert.match(html, /<pre tabindex="0"><code/);
  assert.match(html, /<div class="table-scroll" tabindex="0"><table>/);
  assert.match(html, /<\/table><\/div>/);
});

test("both published acceptance-criteria pages expose all five task states", () => {
  for (const [lang, label] of [["fi", "Tehtävän tila"], ["en", "Task status"]] as const) {
    const entry = siteContent.wiki.find((wiki) => wiki.id === "acceptance-criteria" && wiki.lang === lang);
    assert.ok(entry, lang);
    const checkboxes = entry.bodyHtml.match(/<input\b[^>]*type="checkbox"[^>]*>/g) ?? [];
    assert.equal(checkboxes.length, 5, lang);
    for (const checkbox of checkboxes) {
      assert.equal(checkbox, '<input disabled="" type="checkbox" aria-label="' + label + '">');
    }
  }
});

test("English digital first aid keeps its six guides, feedback and illustrations in English", () => {
  const links = [
    ["digital-first-aid", "digiensiapu"],
    ["android-updates", "android-paivitys"],
    ["iphone-backup", "iphone-varmistus"],
    ["linux-copy", "linux-kopiointi"],
    ["check-ai-advice", "tekoaly-tarkistus"],
    ["email-account-security", "verkkoturva-kirjautuminen"],
  ];
  const hub = siteContent.articles.find((a) => a.routePath === "/en/guides/digital-first-aid");
  assert.ok(hub);
  for (const [slug, original] of links) {
    const guide = siteContent.articles.find((a) => a.routePath === "/en/guides/" + slug);
    assert.ok(guide, slug);
    assert.equal(guide.original, original);
    assert.ok(guide.bodyHtml.includes('href="/en/contact"'), slug);
    assert.doesNotMatch(guide.bodyHtml, /href="\/(?:contact|articles)(?:\/|")/);
    if (guide === hub) continue;
    assert.ok(hub.bodyHtml.includes('href="' + guide.routePath + '"'));
    const img = "/images/ensiapu/en-" + slug + ".svg";
    assert.ok(guide.bodyHtml.includes('href="' + img + '"'), slug);
    assert.ok(guide.bodyHtml.includes('src="' + img + '"'), slug);
    const svg = readFileSync("public" + img, "utf8");
    assert.match(svg, /<svg [^>]*lang="en"/);
    assert.match(svg, /<title[^>]*>[^<]+<\/title>/);
    assert.doesNotMatch(svg, /Havainnekuva|Asetukset|puhelin|Tarkista|Valitse|[äö]/i);
    for (let i = 1; i <= 4; i++) assert.ok(svg.includes(">" + i + "</text>"), slug);
  }
});
