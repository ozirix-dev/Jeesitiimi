// Run after the static build. Pass a local Chromium or Brave executable as argument.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ executablePath: process.argv[2] });
let checks = 0;
try {
  for (const width of [320, 412, 880, 881, 1280]) {
    for (const mode of ["normal", "no-audio", "offline-script", "no-js"]) {
      const page = await browser.newPage({ viewport: { width, height: 823 }, javaScriptEnabled: mode !== "no-js" });
      page.setDefaultTimeout(5000);
      const loads = mode === "normal" || mode === "no-audio";
      if (mode === "no-audio") await page.addInitScript(() => {
        Object.defineProperty(window, "speechSynthesis", { value: undefined });
      });
      let release;
      await page.route("**/*", async (route) => {
        const { origin, pathname } = new URL(route.request().url());
        if (origin !== "https://test.invalid") return route.abort();
        if (pathname.endsWith(".js")) {
          if (!loads) return route.abort();
          await new Promise((resolve) => { release = resolve; });
        }
        const file = pathname.endsWith("/") ? pathname + "index.html" : pathname.includes(".") ? pathname : pathname + ".html";
        return route.fulfill({ path: "dist" + file });
      });
      const positions = () => page.evaluate(() => ["main", ".rich"].map((selector) =>
        Math.round(document.querySelector(selector)?.getBoundingClientRect().top ?? 0)));
      for (const path of ["/", "/articles/windows-11-ensiapu", "/en/"]) {
        const where = [path, mode, width].join(" ");
        release = undefined;
        const loading = page.goto("https://test.invalid" + path);
        await page.locator("h1").waitFor();
        const before = await positions();
        if (loads) {
          assert.ok(release, where);
          release();
        }
        await loading;
        if (path.includes("ensiapu")) {
          const supported = mode === "normal" && await page.evaluate(() => !!window.speechSynthesis && !!window.SpeechSynthesisUtterance);
          assert.equal(await page.locator(".tools").isVisible(), supported, where);
          assert.equal(await page.locator(".speech-fallback").isVisible(), !supported, where);
        }
        assert.deepEqual(await positions(), before, where);
        const toggle = page.locator(".compact-menu summary");
        assert.equal(await toggle.isVisible(), width <= 880, where);
        if (width <= 880) await toggle.press("Enter");
        const links = page.locator("header nav a:visible");
        assert.equal(await links.count(), 4, where);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), where);
        if (width <= 880) {
          if (loads) {
            await links.first().press("Escape");
            assert.ok(await toggle.evaluate((el) => el === document.activeElement), where);
          } else await toggle.press("Enter");
          assert.equal(await links.count(), 0, where);
        }
        checks++;
      }
      await page.close();
    }
  }
  console.log(checks + " navigation and layout checks passed");
} finally {
  await browser.close();
}
