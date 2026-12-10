import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { checkTranslations, sourceHash } from "./i18n-check.mjs";

const docsJson = (languages = ["en", "zh-Hant"]) => JSON.stringify({
  navigation: { languages: languages.map((language) => ({ language, tabs: [] })) },
});

function docs(t, files, { json = docsJson() } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "i18n-check-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, "docs.json"), json);
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    fs.writeFileSync(path.join(root, name), content);
  }
  return root;
}

const translation = (english, rel) =>
  `---\ntitle: 翻譯\nx-i18n:\n  source_path: ${rel}\n  source_hash: ${sourceHash(english)}\n---\n\n內容\n`;

test("reports a page with no translation as missing", (t) => {
  const root = docs(t, { "index.md": "# Home\n", "start/install.md": "# Install\n", "zh-TW/index.md": translation("# Home\n", "index.md") });
  assert.deepEqual(checkTranslations(root), { missing: ["start/install.md"], stale: [], orphans: [] });
});

test("reports a changed English page as stale", (t) => {
  const root = docs(t, { "index.md": "# Home, edited\n", "zh-TW/index.md": translation("# Home\n", "index.md") });
  assert.deepEqual(checkTranslations(root), { missing: [], stale: ["index.md"], orphans: [] });
});

test("passes when every page has a matching hash", (t) => {
  const root = docs(t, {
    "index.md": "# Home\n",
    "guide/a.mdx": "# A\n",
    "zh-TW/index.md": translation("# Home\n", "index.md"),
    "zh-TW/guide/a.mdx": translation("# A\n", "guide/a.mdx"),
  });
  assert.deepEqual(checkTranslations(root), { missing: [], stale: [], orphans: [] });
});

test("ignores docs/zh-TW itself as a source", (t) => {
  const root = docs(t, { "index.md": "# Home\n", "zh-TW/index.md": translation("# Home\n", "index.md") });
  assert.deepEqual(checkTranslations(root), { missing: [], stale: [], orphans: [] });
});

test("reports a zh-TW page with no English source as an orphan", (t) => {
  const root = docs(t, { "index.md": "# Home\n", "zh-TW/index.md": translation("# Home\n", "index.md"), "zh-TW/old/page.md": "# only zh\n" });
  assert.deepEqual(checkTranslations(root), { missing: [], stale: [], orphans: ["old/page.md"] });
});

test("reports docs.json.zh-Hant as missing when the language is absent", (t) => {
  const root = docs(t, { "index.md": "# Home\n", "zh-TW/index.md": translation("# Home\n", "index.md") }, { json: docsJson(["en"]) });
  assert.deepEqual(checkTranslations(root), { missing: ["docs.json:zh-Hant"], stale: [], orphans: [] });
});
