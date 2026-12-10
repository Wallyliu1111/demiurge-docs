import assert from "node:assert/strict";
import { test } from "node:test";
import { serve } from "./test-helpers/static-site.mjs";

test("search result links are slashless", { timeout: 60000 }, async (t) => {
  const { page, base } = await serve(t);
  await page.goto(`${base}/`, { waitUntil: "domcontentloaded" });
  await page.locator("[data-search-open]").first().click();
  await page.locator("[data-search-input]").fill("cron scheduler");
  await page.locator(".search-result").first().waitFor();
  const hrefs = await page.locator(".search-result").evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")));
  assert.ok(hrefs.includes("/alpha"), `expected /alpha in ${JSON.stringify(hrefs)}`);
  for (const href of hrefs) assert.ok(href === "/" || !href.endsWith("/"), `search link ${href} must not end with a slash`);
});
