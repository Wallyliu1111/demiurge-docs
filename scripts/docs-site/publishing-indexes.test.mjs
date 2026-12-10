import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { DomUtils, parseDocument } from "htmlparser2";
import { fixture, run } from "./test-helpers/redirect-fixture.mjs";

function generate(f, script) {
  const result = run(f.root, script);
  assert.equal(result.status, 0, result.stderr);
  return result;
}

test("search uses the same YAML titles and summaries as pages", (t) => {
  const f = fixture(t, [], {
    "folded.md": '---\ntitle: >-\n  Friendly guide\nsummary: >-\n  A useful\n  summary.\n---\n# Fallback\n\nReadable body.\n',
    "quoted.mdx": '\uFEFF---\r\ntitle: "Quoted \\"title\\""\r\nsummary: "Reader\'s guide"\r\n---\r\n# Fallback\r\n\r\nQuoted body.\r\n',
    "numeric.md": '---\ntitle: 2026\nsummary: 123\n---\n# Fallback\n\nNumeric body.\n',
    "zero.md": '---\ntitle: 0\nsummary: 0\n---\n# Fallback\n\nZero body.\n',
  });
  const built = f.build();
  assert.equal(built.status, 0, built.stderr);
  generate(f, "search-index.mjs");
  const site = path.join(f.root, "dist/docs-site");
  const entries = JSON.parse(fs.readFileSync(path.join(site, "docs-search.json"), "utf8")).entries;
  for (const [route, title, summary] of [
    ["folded", "Friendly guide", "A useful summary."],
    ["quoted", 'Quoted "title"', "Reader's guide"],
    ["numeric", "2026", "123"],
    ["zero", "0", "0"],
  ]) {
    const entry = entries.find((item) => item.url === `/${route}`);
    assert.equal(entry?.title, title, route);
    assert.equal(entry.snippet, summary, route);
    const html = fs.readFileSync(path.join(site, route, "index.html"), "utf8");
    const document = parseDocument(html);
    const heading = DomUtils.findOne((node) => node.name === "h1", document.children);
    const description = DomUtils.findOne((node) => node.name === "meta" && node.attribs.name === "description", document.children);
    assert.equal(DomUtils.textContent(heading), title, route);
    assert.equal(description.attribs.content, summary, route);
  }
});
