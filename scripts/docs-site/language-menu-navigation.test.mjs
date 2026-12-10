import assert from "node:assert/strict";
import { test } from "node:test";
import { serve } from "./test-helpers/static-site.mjs";

test("language menu follows in-site navigation", { timeout: 60000 }, async (t) => {
  const { page, base } = await serve(t);
  await page.goto(`${base}/alpha`, { waitUntil: "domcontentloaded" });
  const zhLink = page.locator('[data-language-picker] a[data-locale-option]', { hasText: "繁體中文" });
  assert.equal(await zhLink.getAttribute("href"), "/zh-TW/alpha");
  await page.locator(".page-nav a.next").click();
  await page.waitForURL(`${base}/beta`);
  await page.locator("[data-language-trigger]").click();
  assert.equal(await zhLink.getAttribute("href"), "/zh-TW/beta");
  assert.equal(await page.locator("[data-language-trigger]").getAttribute("aria-expanded"), "true");
});
