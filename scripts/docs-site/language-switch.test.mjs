import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fixture, run, write } from "./test-helpers/redirect-fixture.mjs";

function localeLinks(html) {
  return Object.fromEntries([...html.matchAll(/<a class="language-option[^"]*"[^>]*href="([^"]*)"[^>]*data-locale-option>.*?<span class="language-name">([^<]*)</gu)]
    .map(([, href, name]) => [name, href]));
}

test("language switch to an untranslated page lands on the zh-TW home", (t) => {
  const f = fixture(t, [], {
    "only-english.md": "# Only English\n",
    "both.md": "# Both\n",
    "zh-TW/index.md": "# 首頁\n",
    "zh-TW/both.md": "# 兩種語言\n",
  });
  write(f.root, "docs/docs.json", JSON.stringify({
    navigation: { languages: [
      { language: "en", tabs: [{ tab: "Docs", groups: [{ group: "G", pages: ["index", "only-english", "both"] }] }] },
      { language: "zh-Hant", tabs: [{ tab: "文件", groups: [{ group: "組", pages: ["zh-TW/index", "zh-TW/both"] }] }] },
    ] },
  }));
  const built = run(f.root, "build.mjs", { DOCS_SITE_ARTIFACT_MODE: "shell" });
  assert.equal(built.status, 0, built.stderr);
  const site = path.join(f.root, "dist/docs-site");
  const read = (route) => fs.readFileSync(path.join(site, route, "index.html"), "utf8");
  assert.equal(localeLinks(read("only-english"))["繁體中文"], "/zh-TW/");
  assert.equal(localeLinks(read("both"))["繁體中文"], "/zh-TW/both");
  assert.ok(fs.existsSync(path.join(site, "zh-TW/index.html")));
});
