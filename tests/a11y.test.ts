import assert from "node:assert/strict";
import test from "node:test";
import { siteContent } from "../src/generated/content.generated";

// A form control without an accessible name is an axe `label` violation, and a
// focusable control hidden with aria-hidden is an `aria-hidden-focus` violation.
// This guard runs in `npm test`, so the class of defect stays caught in CI even
// though the full axe pass needs a real browser.

type Control = { tag: string; attributes: Map<string, string> };
type Document = { path: string; lang: string; html: string };

function controls(html: string): Control[] {
  return [...html.matchAll(/<input\b([^>]*)>/g)].map((match) => {
    const attributes = new Map<string, string>();
    for (const [, name, value] of match[1].matchAll(/([a-zA-Z-]+)(?:="([^"]*)")?/g)) {
      attributes.set(name.toLowerCase(), value ?? "");
    }
    return { tag: match[0], attributes };
  });
}

function named(control: Control) {
  return control.attributes.has("aria-label") || control.attributes.has("aria-labelledby");
}

function hidden(control: Control) {
  return control.attributes.get("aria-hidden") === "true";
}

function focusable(control: Control) {
  return !control.attributes.has("disabled") && control.attributes.get("tabindex") !== "-1";
}

function documents(): Document[] {
  const result: Document[] = [];
  for (const entry of siteContent.articles) {
    result.push({ path: entry.routePath, lang: entry.lang ?? "fi", html: entry.bodyHtml });
  }
  for (const entry of siteContent.wiki) {
    result.push({ path: entry.routePath, lang: entry.lang ?? "fi", html: entry.bodyHtml });
  }
  return result;
}

test("every generated form control has an accessible name or is inert", () => {
  const offenders: string[] = [];
  for (const document of documents()) {
    for (const control of controls(document.html)) {
      if (!named(control) && !hidden(control)) offenders.push(document.path + " unnamed " + control.tag);
      if (hidden(control) && focusable(control)) offenders.push(document.path + " hidden-focusable " + control.tag);
    }
  }
  assert.deepEqual(offenders, []);
});

test("Markdown task checkboxes keep a localized accessible name and their state", () => {
  const labels = { fi: "Tehtävän tila", en: "Task status" };
  let seen = 0;
  for (const document of documents()) {
    for (const control of controls(document.html)) {
      if (control.attributes.get("type") !== "checkbox") continue;
      seen += 1;
      assert.equal(control.attributes.get("aria-label"), labels[document.lang as "fi" | "en"], document.path);
      assert.ok(control.attributes.has("disabled"), document.path);
      assert.ok(!hidden(control), document.path + " must stay exposed to assistive technology");
    }
  }
  assert.ok(seen > 0, "expected at least one Markdown task checkbox in generated content");
});
