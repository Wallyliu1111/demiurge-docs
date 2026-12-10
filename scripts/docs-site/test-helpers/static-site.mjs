import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";
import { fixture, repo, run, write } from "./redirect-fixture.mjs";

// Builds a two-language site with search and serves it the way Cloudflare Workers assets do
// with html_handling "drop-trailing-slash": /folder serves folder/index.html.
export async function serve(t) {
  const f = fixture(t, [], {
    "alpha.md": "# Alpha\n\nThe alpha page talks about cron scheduler jobs.\n",
    "beta.md": "# Beta\n\nThe beta page.\n",
    "zh-TW/index.md": "# 首頁\n",
    "zh-TW/alpha.md": "# 甲頁\n\n甲頁談排程。\n",
    "zh-TW/beta.md": "# 乙頁\n",
  });
  write(f.root, "docs/docs.json", JSON.stringify({
    name: "Navigation fixture",
    navigation: { languages: [
      { language: "en", tabs: [{ tab: "Docs", groups: [{ group: "Guide", pages: ["index", "alpha", "beta"] }] }] },
      { language: "zh-Hant", tabs: [{ tab: "文件", groups: [{ group: "指南", pages: ["zh-TW/index", "zh-TW/alpha", "zh-TW/beta"] }] }] },
    ] },
  }));
  fs.symlinkSync(path.join(repo, "node_modules"), path.join(f.root, "node_modules"), process.platform === "win32" ? "junction" : "dir");
  const built = f.build();
  assert.equal(built.status, 0, built.stderr);
  for (const script of ["pagefind-build.mjs", "pagefind-normalize.mjs"]) {
    const step = run(f.root, script);
    assert.equal(step.status, 0, step.stderr);
  }
  const site = path.join(f.root, "dist/docs-site");
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");
    const file = path.join(site, decodeURIComponent(url.pathname).replace(/^\/+/, ""));
    const resolved = fs.existsSync(file) && fs.statSync(file).isDirectory() ? path.join(file, "index.html") : file;
    if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) return res.writeHead(404).end();
    const type = ({ ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".wasm": "application/wasm" })[path.extname(resolved)] || "application/octet-stream";
    res.setHeader("Content-Type", type);
    res.end(fs.readFileSync(resolved));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => new Promise((resolve) => { server.closeAllConnections(); server.close(resolve); }));
  const browser = await chromium.launch({ headless: true });
  t.after(() => browser.close());
  const page = await browser.newPage();
  page.setDefaultTimeout(10000);
  return { page, base: `http://127.0.0.1:${server.address().port}` };
}

