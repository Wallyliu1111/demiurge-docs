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

function buildSite(t) {
  const body = (title) => `# ${title}\n\n## Section\n\n\`\`\`bash\necho hi\n\`\`\`\n\n<Prompt title="P">\nHello\n</Prompt>\n`;
  const f = fixture(t, [], {
    "index.md": "# Home\n",
    "intro.md": "# Intro\n",
    "about.md": body("About"),
    "more.md": "# More\n",
    "zh-TW/index.md": "# 首頁\n",
    "zh-TW/intro.md": "# 簡介\n",
    "zh-TW/about.md": body("關於"),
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
  read.site = site;
  return read;
}

test("zh-TW pages render their chrome in zh-TW and en pages keep English", (t) => {
  const read = buildSite(t);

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

const labels = (html) => [...html.matchAll(/\s(?:aria-label|title|data-copy-label)="([^"]*)"/g)].map((m) => m[1]);
const runtime = (html) => JSON.parse(html.match(/<script type="application\/json" id="docs-ui-strings">([\s\S]*?)<\/script>/)?.[1] ?? assert.fail("docs-ui-strings blob missing"));

test("zh-TW aria labels, copy controls and runtime strings are localised; en stays English", (t) => {
  const read = buildSite(t);
  const zh = read("zh-TW/about");
  const zhLabels = labels(zh);
  for (const label of ["社群", "社群連結", "頁面路徑", "複製程式碼", "複製段落連結", "複製提示詞"]) assert.ok(zhLabels.includes(label), `zh-TW page lacks label ${label}`);
  for (const label of ["Community", "Community links", "Breadcrumb", "Copy code", "Copy link to section", "Copy prompt"]) assert.ok(!zhLabels.includes(label), `zh-TW page still has ${label}`);
  assert.match(zh, /<span class="oc-visually-hidden">複製程式碼<\/span>/);
  assert.deepEqual(runtime(zh), {
    copy: "複製", copied: "已複製", copyFailed: "複製失敗", copying: "複製中", copyingEllipsis: "複製中…",
    searching: "搜尋中…", noResults: "找不到結果", noResultsHint: "試試減少關鍵字，或輸入指令、頻道名稱。",
    searchUnavailable: "目前無法搜尋", searchUnavailableHint: "請稍後再試，或使用導覽列瀏覽文件。",
    showMore: "顯示更多", showLess: "顯示較少", expandDiagram: "放大圖表", closeDiagram: "關閉放大圖表",
    expandedDiagram: "放大後的圖表", fitDiagram: "符合視窗大小", diagramError: "無法顯示圖表",
  });

  const en = read("about");
  const enLabels = labels(en);
  for (const label of ["Community", "Community links", "Breadcrumb", "Copy code", "Copy link to section", "Copy prompt"]) assert.ok(enLabels.includes(label), `en page lacks label ${label}`);
  const ui = runtime(en);
  assert.equal(ui.copied, "Copied");
  assert.equal(ui.copyFailed, "Copy failed");
  assert.equal(ui.copyingEllipsis, "Copying...");
  assert.equal(ui.searching, "Searching…");
  assert.equal(ui.noResults, "No results found");
  assert.equal(ui.searchUnavailable, "Search is unavailable");
  assert.equal(ui.noResultsHint, "Try fewer words, a command, or the name of a channel.");

  const js = fs.readFileSync(path.join(read.site, "assets/docs-site.js"), "utf8");
  assert.doesNotMatch(js, /[\u4e00-\u9fff]/, "bundle stays locale-neutral");
});
