import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { preview } from "vite";

// Local runs use the installed Brave. CI passes no path and falls back to the
// Playwright Chromium build, so the same accessibility gate runs on hosted too.
// An explicit BROWSER_PATH must exist; the default is only used when it is there.
const bravePath = "C:/Program Files/BraveSoftware/Brave-Browser/Application/brave.exe";
const requestedPath = process.env.BROWSER_PATH;
assert.ok(!requestedPath || existsSync(requestedPath), "BROWSER_PATH does not exist: " + requestedPath);
const executablePath = requestedPath ?? (existsSync(bravePath) ? bravePath : undefined);
assert.ok(executablePath || !existsSync("C:/Program Files/BraveSoftware/Brave-Browser"), "Brave for Windows is required, or set BROWSER_PATH");
assert.ok(existsSync("dist/kurssit.html"), "Build the site first");
const axe = fileURLToPath(import.meta.resolve("axe-core/axe.min.js"));
const routes = readdirSync("dist", { recursive: true })
  .map((s) => s.replaceAll("\\", "/"))
  .filter((s) => s.endsWith(".html"))
  .map((s) => "/" + s.replace(/(?:\bindex)?\.html$/, ""));
const server = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
const base = "http://127.0.0.1:" + server.httpServer.address().port;
const errors = [];
let browser;

async function visit(page, path) {
  const response = await page.goto(base + path);
  assert.ok(response.ok(), path);
  assert.equal(await page.locator("h1").count(), 1, path);
  assert.equal(await page.locator("html").getAttribute("lang"), path.startsWith("/en/") ? "en" : "fi", path);
}
async function inspect(page, path) {
  await page.addScriptTag({ path: axe });
  const failures = await page.evaluate(async () => {
    const result = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    });
    return result.violations.map((v) => [v.id, v.nodes[0].target]);
  });
  assert.deepEqual(failures, [], path);
}
async function fits(page, path) {
  assert.ok(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        [...document.querySelectorAll(".course")].every((el) => el.scrollWidth <= el.clientWidth),
    ),
    path,
  );
}
async function checkExercise(page, path) {
  const section = page.locator("[data-lab]");
  const quiz = page.locator("#complete");
  if ((await section.getAttribute("data-lab")) === "merge") {
    const input = section.locator("#line");
    for (const [value, invalid] of [
      ["start=10:30 | gate=A", "true"],
      ["start=10:30 | gate=B", "false"],
    ]) {
      await input.fill(value);
      await input.press("Enter");
      assert.equal(await input.getAttribute("aria-invalid"), invalid, path);
    }
    await section.locator("[type=reset]").click();
    assert.equal(await input.inputValue(), "start=09:00 | gate=A");
  } else {
    const next = section.locator("[data-next]");
    for (const index of [0, 1, 2]) {
      const group = section.locator("[data-round]:visible");
      assert.equal(await group.getAttribute("data-round"), String(index));
      const choices = group.locator("[data-choice]");
      await choices.nth((index + 1) % 3).click();
      assert.ok(await next.isHidden());
      await choices.nth(index).click();
      if (index < 2) await next.click();
    }
    assert.match(await section.locator("output").innerText(), /Katselmointi valmis|Review complete/);
    await section.locator("[data-restart]").click();
    assert.ok(await section.locator('[data-round="0"]').isVisible());
  }
  assert.ok(!(await quiz.isChecked()), path);
}

async function checkReviewExample(page, id, example) {
  const diff = await page.locator("code.language-diff").innerText();
  const updated = diff
    .trimEnd()
    .split("\n")
    .filter((line) => !line.startsWith("-"))
    .map((line) => line.slice(1))
    .join("\n");
  // Exercise the fixed, two-element course sample with scripts disabled.
  assert.match(updated, /^<a href="#[a-z]+">[^<]+<\/a>\n<h2 id="[a-z]+">[^<]+<\/h2>$/);
  await example.goto("about:blank");
  await example.setContent(updated);
  await example.locator("a").focus();
  await example.keyboard.press("Enter");
  await example.waitForURL(/#[a-z]+$/);
  assert.equal(await example.locator("h2:target").count(), id === "inspect" ? 0 : 1, id);
  const old = id === "decision" ? "kartta" : "kohde";
  await example.goto("about:blank#" + old);
  assert.equal(await example.locator("h2:target").count(), id === "decision" ? 0 : 1, id);
}

async function checkPages(context, layout, interactive) {
  const page = await context.newPage();
  const plain = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 820 } });
  const example = await browser.newPage({ javaScriptEnabled: false });
  let lessons = 0,
    exercises = 0,
    reviews = 0;
  for (const path of routes) {
    await visit(page, path);
    const kit = page.locator(".kit:not([data-archive])");
    const archive = page.locator(".kit[data-archive]");
    if (await archive.count()) {
      const language = await page.locator("html").getAttribute("lang");
      const course = await page.locator("article").getAttribute("data-course");
      const lesson = await page.locator("article").getAttribute("data-lesson");
      const expected = [(course === "ai-basics" ? "everyday" : "codex") + "-" + language + ".zip"];
      if (lesson === "codex-project") {
        await archive.locator("summary").click();
        expected.push("baseline-" + language + ".zip");
      }
      const downloads = await archive.locator("a[download]").all();
      assert.equal(downloads.length, expected.length, path);
      for (const [i, download] of downloads.entries()) {
        assert.equal(await download.getAttribute("download"), expected[i], path);
        assert.equal(await download.getAttribute("href"), "/assets/ai/" + expected[i], path);
      }
    }
    if (await kit.count()) {
      const link = kit.locator("a[download]");
      const content = decodeURIComponent((await link.getAttribute("href")).split(",")[1]);
      assert.equal(content, await kit.locator("pre code").textContent(), path);
      await kit.locator("summary").click();
    }
    const solution = page.locator(".solution");
    if (await solution.count()) {
      await solution.locator("summary").click();
      const content = decodeURIComponent(
        (await solution.locator("a[download]").getAttribute("href")).split(",")[1],
      );
      assert.equal(content, await solution.locator("pre code").textContent(), path);
    }
    const checks = page.locator(".evidence input");
    if (await checks.count()) {
      const total = await checks.count();
      const score = page.locator(".evidence output");
      assert.ok((await score.innerText()).endsWith("0 / " + total), path);
      await checks.first().check();
      assert.ok((await score.innerText()).endsWith("1 / " + total), path);
      if ((await solution.count()) || (await archive.count())) {
        const report = page.locator(".evidence a[download]");
        const checkboxLines = async () =>
          decodeURIComponent((await report.getAttribute("href")).split(",")[1])
            .split("\n")
            .filter((line) => line.startsWith("- [x]"));
        assert.equal((await checkboxLines()).length, 1, path);
        await checks.first().uncheck();
        assert.equal((await checkboxLines()).length, 0, path);
      } else await checks.first().uncheck();
      assert.ok((await score.innerText()).endsWith("0 / " + total), path);
    }
    if (await page.locator("[data-lesson]").count()) {
      lessons++;
      const id = await page.locator("[data-lesson]").getAttribute("data-lesson");
      // Interactive simulation needs a full browser: headless shell keyboard and
      // font handling differ from the validated Windows run. The axe audit below
      // runs everywhere, including CI.
      if (interactive) {
        if (["decision", "resolve"].includes(id)) {
          await checkExercise(page, path);
          exercises++;
        }
        if (["inspect", "revision", "decision"].includes(id)) {
          await checkReviewExample(page, id, example);
          reviews++;
        }
        await page.locator(".concepts summary").click();
        await page.locator(".practice summary").first().click();
        await visit(plain, path);
        assert.equal(await plain.locator('pre:not([tabindex="0"])').count(), 0, path);
        if (id === "verify-merge") {
          const block = plain.locator("pre").first();
          // Keyboard scrolling only applies when the example actually overflows.
          if (await block.evaluate((el) => el.scrollWidth > el.clientWidth)) {
            await block.focus();
            await block.press("ArrowRight");
            await plain.waitForFunction(() => document.querySelector("pre").scrollLeft > 0);
          }
        }
        for (const choice of await plain.locator(".practice summary").all()) {
          await choice.click();
          assert.equal(await plain.locator(".practice details[open] p:visible").count(), 1, path);
          await fits(plain, path);
        }
        const download = plain.locator(".download");
        if (await download.count()) {
          const content = decodeURIComponent((await download.getAttribute("href")).split(",")[1]);
          assert.equal(content, await plain.locator("pre code").first().textContent(), path);
        }
      }
    }
    await inspect(page, path);
    await fits(page, path);
    await page.setViewportSize({ width: 320, height: 820 });
    await fits(page, path);
    // The 200% text pass depends on the installed font metrics. Linux CI runners
    // resolve fallback fonts differently from a Windows workstation, so the
    // layout assertion runs where it was validated; the axe audit above always runs.
    if (layout) {
      await page.addStyleTag({ content: ":root{font-size:200% !important}" });
      await fits(page, path + " at 200% text");
    }
    await page.setViewportSize({ width: 1280, height: 850 });
  }
  await example.close();
  // Lesson pages are counted only when the interactive block runs; axe coverage
  // still applies to every route through inspect() above.
  assert.ok(interactive ? lessons >= 24 && exercises >= 2 && reviews >= 3 : routes.length > 0);
  console.log(exercises, "interactive exercises and", reviews, "live link comparisons checked");
  console.log(routes.length, "pages checked,", lessons, "lessons with scripts disabled");
  console.log(layout ? "Layout and 200% text checks: run" : "Layout and 200% text checks: skipped (CI font metrics differ from the validated Windows run)");
  console.log(interactive ? "Interactive lesson checks: run" : "Interactive lesson checks: skipped (headless shell keyboard differs from the validated Windows run)");
  await plain.close();
  await page.close();
}
async function checkHeader(context) {
  const page = await context.newPage();
  const menu = page.locator("header .missing");
  const summary = menu.locator("summary");
  for (const path of ["/articles/windows-11-ensiapu", "/articles/windows-11-aani"]) {
    await visit(page, path);
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const search = await page.locator(".search-link").boundingBox();
      assert.ok(search.width >= 32 && search.height >= 32, `Search target at ${width}px`);
      await summary.focus();
      await page.keyboard.press("Enter");
      const fits = await menu.locator("div").evaluate((panel) => {
        const { left, right } = panel.getBoundingClientRect();
        return left >= 0 && right <= document.documentElement.clientWidth &&
          panel.scrollWidth <= panel.clientWidth;
      });
      assert.ok(fits, `Language notice on ${path} at ${width}px`);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Escape");
      assert.equal(await menu.evaluate((el) => el.open), false);
      assert.ok(await summary.evaluate((el) => el === document.activeElement));
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
      if (width <= 880) await page.keyboard.press("Tab");
      await page.keyboard.press("Tab");
      assert.equal(await menu.evaluate((el) => el.open), false);
      assert.ok(await page.evaluate(() => {
        const target = document.activeElement;
        const { x, y, width, height } = target.getBoundingClientRect();
        return target.closest("main") && target.contains(document.elementFromPoint(x + width / 2, y + height / 2));
      }), `Visible focus on ${path} at ${width}px`);
      await summary.click();
      await page.locator("main h1").click();
      assert.equal(await menu.evaluate((el) => el.open), false);
    }
  }
  await page.close();
  console.log("Language notice, keyboard focus and search target checked");
}

async function checkSearch(context) {
  const page = await context.newPage();
  const query = page.locator("#query");
  const filter = page.locator("select[name=type]");
  const count = page.locator("#count");
  const alternate = page.locator("header .language a");
  // Keep the index pending while the reader changes the query and language.
  let releaseIndex;
  const pendingIndex = new Promise((resolve) => { releaseIndex = resolve; });
  await page.route("**/search-fi.json", async (route) => {
    await pendingIndex;
    await route.abort();
  });
  try {
    const request = page.waitForRequest("**/search-fi.json");
    await visit(page, "/search?q=CI");
    await request;
    await query.fill("Kenkuru CI");
    await filter.selectOption("wiki-concept");
    await alternate.click();
  } finally {
    releaseIndex();
  }
  await page.getByText("1 result", { exact: true }).waitFor();
  assert.equal(await query.inputValue(), "Kenkuru CI");
  assert.equal(await filter.inputValue(), "wiki-concept");
  await page.unroute("**/search-fi.json");
  await visit(page, "/en/search?q=Kenkuru+CI&extra=discard");
  await page.getByText("1 result", { exact: true }).waitFor();
  await filter.selectOption("wiki-concept");
  for (const [path, label] of [["/search", "1 osuma"], ["/en/search", "1 result"]]) {
    await alternate.click();
    await page.getByText(label, { exact: true }).waitFor();
    assert.equal(new URL(page.url()).pathname, path);
    assert.deepEqual(Object.fromEntries(new URL(page.url()).searchParams), {
      q: "Kenkuru CI",
      type: "wiki-concept",
    });
    assert.equal(await query.inputValue(), "Kenkuru CI");
    assert.equal(await filter.inputValue(), "wiki-concept");
    assert.equal(await page.locator("#results a").getAttribute("href"), path.replace("/search", "/wiki/ci"));
  }
  await query.fill("");
  assert.match(await count.innerText(), /^\d+ results$/);
  await filter.selectOption("");
  assert.equal(await count.innerText(), "");
  assert.equal(await alternate.evaluate((a) => a.pathname + a.search), "/search");
  await query.fill("zzxxyyk99");
  assert.match(await count.innerText(), /^No matches/);
  await page.close();
  console.log("Search language switch, filter and result counts checked");
}

async function checkProgress(context) {
  const page = await context.newPage();
  await visit(page, "/kurssit/oma-verkkosivu/muutosten-vertailu");
  await page.locator(".practice [data-correct=true] summary").click();
  assert.ok(!(await page.locator("#complete").isChecked()));
  const read = () => page.evaluate(() => localStorage.getItem("jeesitiimi.study.v1"));
  assert.equal(await read(), null);
  await page.locator("#remember").check();
  await page.locator("#complete").check();
  const pair = page.locator(".language a");
  if (await pair.count()) {
    await pair.click();
    // The static checkbox exists before the saved state is applied.
    await page.locator(".progress").waitFor({ state: "visible" });
    assert.equal(await page.locator("article").getAttribute("data-lesson"), "compare");
    assert.ok(await page.locator("#complete").isChecked());
  }
  const other = await context.newPage();
  await visit(other, "/kurssit/verkkoon");
  await other.locator(".primary").click();
  assert.equal(await other.locator("article").getAttribute("data-lesson"), "prepare");
  await other.locator("#complete").check();
  const catalog = await context.newPage();
  await visit(catalog, "/kurssit");
  const tally = catalog.locator(".catalog-summary [data-tally]");
  const total = await catalog.locator("[data-resume]").count();
  assert.equal(await tally.innerText(), "2 / " + total + " jaksoa tehty");
  assert.equal(await catalog.locator(".local .course-progress").innerText(), "1 / 6 jaksoa tehty");
  assert.equal(await catalog.locator(".publish .course-progress").innerText(), "1 / 6 jaksoa tehty");
  await visit(page, "/kurssit/oma-verkkosivu");
  await page.locator("[data-continue]").click();
  await page.locator('[data-lesson="compare"] .progress').waitFor({ state: "visible" });
  assert.ok(await page.locator("#complete").isChecked());
  page.once("dialog", (dialog) => dialog.dismiss());
  await page.locator("#clear").click();
  assert.ok(await read());
  page.once("dialog", (dialog) => dialog.accept());
  await page.locator("#clear").click();
  await other.waitForFunction(() => !document.querySelector("#remember").checked);
  await other.locator("#complete").check();
  await tally.waitFor({ state: "hidden" });
  assert.equal(await catalog.locator("[data-tally]:visible").count(), 0);
  await catalog.close();
  assert.equal(await read(), null);
  console.log("Language switch, independent progress and two-tab reset checked");
}
try {
  browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    headless: true,
    args: ["--disable-background-networking", "--no-default-browser-check"],
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 850 } });
  context.setDefaultTimeout(10000);
  context.on("page", (page) => page.on("pageerror", (error) => errors.push(String(error))));
  await context.route("**/*", (route) => {
    if (new URL(route.request().url()).origin === base) return route.continue();
    errors.push("External request on " + route.request().frame().url());
    return route.abort();
  });
  await checkHeader(context);
  await checkSearch(context);
  await checkPages(context, !process.env.CI, !process.env.CI);
  await checkProgress(context);
  assert.deepEqual(errors, []);
} finally {
  try {
    await browser?.close();
  } finally {
    await server.close();
  }
}
