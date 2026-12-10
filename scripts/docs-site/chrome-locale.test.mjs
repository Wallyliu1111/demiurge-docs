import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fixture, run, write } from "./test-helpers/redirect-fixture.mjs";

const english = /\b(Docs|Website|Product|Resources|Project|Releases|Privacy|Terms|Copy page|Copy|View as Markdown|Open in ChatGPT|Open in Claude|View this page|Ask questions|Open page actions|Previous|Next|Page navigation|Page feedback|Was this useful|Yes|No|Edit source|Raise issue|Open issue|Thanks|What were you looking for|What was missing|Search documentation|Search results|Clear search|Close search|Cancel|Suggested searches|Install|Language|Preferences|Social links|Community and preferences|Demiurge sites|Different AIs)\b/;

// Visible text plus the attributes screen readers and tooltips expose.
function userVisible(region) {
  const tokens = [...region.matchAll(/>([^<>]+)</g)].map((m) => m[1]);
  for (const m of region.matchAll(/\s(?:aria-label|title|placeholder|data-copy-label|data-feedback-thanks)="([^"]*)"/g)) tokens.push(m[1]);
  return tokens.map((token) => token.trim()).filter(Boolean);
}

function region(html, pattern, name) {
  return html.match(pattern)?.[0] ?? assert.fail(`${name} missing`);
}

function chrome(html) {
  return {
    header: region(html, /<header class="site-header">[\s\S]*?<\/header>/, "header"),
    footer: region(html, /<footer class="site-footer">[\s\S]*?<\/footer>/, "footer"),
    tools: region(html, /<div class="page-tools"[\s\S]*?<\/details><\/div><\/div>/, "page tools"),
    pager: region(html, /<nav class="page-nav"[\s\S]*?<\/nav>/, "pager"),
    feedback: region(html, /<section class="page-feedback"[\s\S]*?<\/section>/, "feedback"),
    search: region(html, /<div class="search-modal">[\s\S]*?<div class="search-results"/, "search modal"),
  };
}

test("zh-TW pages render their chrome in zh-TW and en pages keep English", (t) => {
  const f = fixture(t, [], {
    "index.md": "# Home\n",
    "intro.md": "# Intro\n",
    "about.md": "# About\n",
    "more.md": "# More\n",
    "zh-TW/index.md": "# 首頁\n",
    "zh-TW/intro.md": "# 簡介\n",
    "zh-TW/about.md": "# 關於\n",
    "zh-TW/more.md": "# 更多\n",
  });
  write(f.root, "docs/docs.json", JSON.stringify({
    name: "Demiurge",
    navigation: { languages: [
      { language: "en", tabs: [{ tab: "Docs", groups: [{ group: "Guide", pages: ["index", "intro", "about", "more"] }] }] },
      { language: "zh-Hant", tabs: [{ tab: "文件", groups: [{ group: "指南", pages: ["zh-TW/index", "zh-TW/intro", "zh-TW/about", "zh-TW/more"] }] }] },
    ] },
  }));
  const built = run(f.root, "build.mjs", { DOCS_SITE_ARTIFACT_MODE: "shell" });
  assert.equal(built.status, 0, built.stderr);
  const site = path.join(f.root, "dist/docs-site");
  const read = (route) => fs.readFileSync(path.join(site, route, "index.html"), "utf8");

  const zh = chrome(read("zh-TW/about"));
  for (const [name, html] of Object.entries(zh)) {
    const leaked = userVisible(html).filter((token) => english.test(token));
    assert.deepEqual(leaked, [], `zh-TW ${name} still has English chrome`);
  }
  assert.match(zh.footer, />網站</);
  assert.match(zh.footer, /href="\/zh-TW"/, "footer Docs link goes to the zh-TW home");
  assert.match(zh.tools, />複製頁面</);
  assert.match(zh.pager, /上一頁/);
  assert.match(zh.pager, /下一頁/);
  assert.match(zh.feedback, />這頁有幫助嗎？</);
  assert.match(zh.feedback, /data-feedback-thanks="謝謝。"/);
  assert.match(zh.search, /placeholder="搜尋文件…"/);
  assert.match(zh.search, /data-search-suggestion="安裝"/);
  assert.match(read("zh-TW"), /<title>Demiurge 文件<\/title>/);

  const en = chrome(read("about"));
  assert.match(en.header, />Website</);
  assert.match(en.header, /<span class="brand-tag">Docs</);
  assert.match(en.footer, />Privacy</);
  assert.match(en.tools, />Copy page</);
  assert.match(en.tools, />Open in Claude</);
  assert.match(en.pager, /Previous/);
  assert.match(en.feedback, />Was this useful\?</);
  assert.match(en.feedback, /data-feedback-thanks="Thanks\."/);
  assert.match(en.search, /placeholder="Search documentation…"/);
  assert.match(en.search, /data-search-suggestion="Auto-Swarm"/);
  assert.match(read(""), /<title>Demiurge Docs<\/title>/);
});
