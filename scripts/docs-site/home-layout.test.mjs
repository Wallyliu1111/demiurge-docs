import assert from "node:assert/strict";
import test from "node:test";
import { parseDocument, DomUtils } from "htmlparser2";
import { createMarkdownRenderer, renderMdxish } from "./mdx-ish.mjs";
import { homeContentHtml } from "./home-content.mjs";
import { homeLayoutHtml } from "./home-layout.mjs";
import { homeStrings } from "./home-strings.mjs";
import { localeLabels } from "./config.mjs";

const fixtures = {
  en: `# Demiurge

Intro paragraph.

<Columns>
  <Card title="Install" href="/start/install" icon="download">Download Demiurge.</Card>
  <Card title="Your first project" href="/start/first-project" icon="folder-open">Pick a folder.</Card>
</Columns>

## What is Demiurge?

A Mac app. See [Agents and roles](/concepts/agents).

## What you need

A Mac with Apple silicon.
`,
  "zh-TW": `# Demiurge

簡介段落。

<Columns>
  <Card title="安裝" href="/start/install" icon="download">下載 Demiurge。</Card>
  <Card title="你的第一個專案" href="/start/first-project" icon="folder-open">選一個資料夾。</Card>
</Columns>

## Demiurge 是什麼？

一個 Mac app。見[代理與角色](/concepts/agents)。

## 你需要什麼

一台 Apple silicon 的 Mac。
`,
};

const elements = (document, predicate) => DomUtils.findAll(predicate, document.children);
const blocks = ["p", "h1", "h2", "h3", "pre"];

test("home strings cover exactly the supported locales with identical shapes", () => {
  const shape = (value) => Array.isArray(value) ? value.map(shape) : typeof value;
  assert.deepEqual(Object.keys(homeStrings).sort(), Object.keys(localeLabels).sort());
  for (const [locale, copy] of Object.entries(homeStrings)) {
    assert.deepEqual(Object.keys(copy), Object.keys(homeStrings.en), locale);
    for (const key of Object.keys(copy)) {
      assert.deepEqual(shape(copy[key]), shape(homeStrings.en[key]), `${locale}.${key}`);
      assert.ok(copy[key].flat(Infinity).every((text) => typeof text === "string" && text.trim()), `${locale}.${key}`);
    }
  }
});

for (const locale of Object.keys(localeLabels)) {
  test(`${locale} homepage uses the shared section layout and keeps its source`, () => {
    const html = renderMdxish(fixtures[locale], createMarkdownRenderer());
    const before = parseDocument(homeContentHtml(html));
    const after = parseDocument(homeLayoutHtml(html, () => "", null, locale));
    const root = elements(after, (node) => node.attribs.class === "home-layout")[0];
    const classes = root.children.filter((node) => node.type === "tag").map((node) => node.attribs.class);
    assert.deepEqual(classes, ["home-heading", "home-quick-links", "home-about", "home-reading-section", "home-reading-section", "home-community"]);
    const remainingText = elements(after, (node) => blocks.includes(node.name)).map(DomUtils.textContent);
    const remainingLinks = elements(after, (node) => node.name === "a").map((node) => node.attribs.href);
    const remainingIds = new Set(elements(after, (node) => node.attribs.id).map((node) => node.attribs.id));
    for (const node of elements(before, (node) => blocks.includes(node.name))) {
      const index = remainingText.indexOf(DomUtils.textContent(node));
      assert.notEqual(index, -1, `missing source content: ${DomUtils.textContent(node)}`);
      remainingText.splice(index, 1);
    }
    for (const node of elements(before, (node) => node.name === "a")) {
      const index = remainingLinks.indexOf(node.attribs.href);
      assert.notEqual(index, -1, `missing source link: ${node.attribs.href}`);
      remainingLinks.splice(index, 1);
    }
    for (const node of elements(before, (node) => node.attribs.id)) assert.ok(remainingIds.has(node.attribs.id), node.attribs.id);
    assert.ok(DomUtils.textContent(after).includes(homeStrings[locale].tagline[0]));
    assert.ok(remainingLinks.includes("https://discord.gg/G8gYRp2UxY"), "Discord link");
    assert.equal(elements(after, (node) => node.attribs.class === "docs-hero").length, 0);
    assert.equal(elements(after, (node) => node.name === "h1" && node.parent?.attribs?.class !== "home-intro").length, 1, "one visible h1");
  });
}
