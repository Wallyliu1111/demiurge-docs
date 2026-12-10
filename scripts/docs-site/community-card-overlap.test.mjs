import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { test } from "node:test";
import { chromium } from "playwright";
import { fixture, repo, write } from "./test-helpers/redirect-fixture.mjs";

const cards = ["One", "Two", "Three", "Four"].map((n) => `  <Card title="${n}" href="/alpha" icon="folder-open">Card ${n} body text.</Card>`).join("\n");

async function serveHome(t) {
  const f = fixture(t, [], { "index.md": `# Home\n\n<Columns>\n${cards}\n</Columns>\n\n## More\n\nText.\n`, "alpha.md": "# Alpha\n" });
  write(f.root, "docs/docs.json", JSON.stringify({ name: "Card fixture", navigation: { languages: [{ language: "en", tabs: [{ tab: "Docs", groups: [{ group: "Guide", pages: ["index", "alpha"] }] }] }] } }));
  fs.symlinkSync(path.join(repo, "node_modules"), path.join(f.root, "node_modules"), "dir");
  const built = f.build();
  assert.equal(built.status, 0, built.stderr);
  const site = path.join(f.root, "dist/docs-site");
  const server = http.createServer((req, res) => {
    const file = path.join(site, decodeURIComponent(new URL(req.url, "http://x").pathname).replace(/^\/+/, ""));
    const resolved = fs.existsSync(file) && fs.statSync(file).isDirectory() ? path.join(file, "index.html") : file;
    if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) return res.writeHead(404).end();
    res.setHeader("Content-Type", ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css" })[path.extname(resolved)] || "application/octet-stream");
    res.end(fs.readFileSync(resolved));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => { server.closeAllConnections(); server.close(resolve); }));
  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());
  return { browser, base: `http://127.0.0.1:${server.address().port}` };
}

// Every visible element inside the article column, as boxes.
const overlapping = (page) => page.evaluate(() => {
  const card = document.querySelector(".community-invite");
  if (!card || card.hidden || getComputedStyle(card).visibility === "hidden") return { visible: false, hits: [] };
  const c = card.getBoundingClientRect();
  const hits = [...document.querySelectorAll(".article *")].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.left < c.right && r.right > c.left && r.top < c.bottom && r.bottom > c.top;
  }).map((el) => el.tagName.toLowerCase() + "." + el.className);
  return { visible: true, hits };
});

test("floating Discord card never overlaps the article content", { timeout: 90000 }, async (t) => {
  const { browser, base } = await serveHome(t);
  for (const [width, height, mustShow] of [[1280, 800, false], [1600, 900, false], [2200, 1000, true]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(`${base}/`, { waitUntil: "load" });
    await page.waitForTimeout(400);
    const { visible, hits } = await overlapping(page);
    assert.deepEqual(hits, [], `${width}x${height}: card overlaps ${hits.slice(0, 3).join(", ")}`);
    if (mustShow) assert.ok(visible, `${width}x${height}: card should stay visible where it fits`);
    await page.close();
  }
});
