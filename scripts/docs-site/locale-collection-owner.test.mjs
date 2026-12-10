import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fixture, write } from "./test-helpers/redirect-fixture.mjs";

const origin = "https://docs.taiwansi.org";
const english = {
  "index.md": "# English home\n\n[Read the target](/target)\n\n![Example](/assets/example.png)\n",
  "target.mdx": "# English target\n\n## Part\nTarget body\n",
  "fallback.md": "# English fallback\n",
  "guide/zh-TW/topic.mdx": "# Nested name that looks like the locale\n",
  "guide/ja/topic.md": "# Nested name of an unsupported locale\n",
  "unknown/topic.md": "# Unknown root\n",
  "ja/topic.md": "# Unmapped root name\n",
};
const translations = {
  "zh-TW/index.md": "# 繁體中文首頁\n",
  "zh-TW/target.mdx": "# 目標頁\n\n## 段落\n\n[Translated](/target#part)\n\n[Fallback](/fallback)\n\n[Explicit fallback](/zh-TW/fallback)\n",
  "zh-TW/guide/zh-TW/topic.md": "# 巢狀\n",
};
const englishRoutes = ["/", "/target", "/fallback", "/guide/zh-TW/topic", "/guide/ja/topic", "/unknown/topic", "/ja/topic"];
const localeRoutes = ["/zh-TW", "/zh-TW/target", "/zh-TW/guide/zh-TW/topic"];
const nav = (language, tab, pages) => ({ language, tabs: [{ tab, groups: [{ group: tab, pages }] }] });

for (const base of ["", "/manual"]) {
  test(`builder gives each locale its own sources with base ${base || "(root)"}`, (t) => {
    const f = fixture(t, [], { ...english, ...translations }, base);
    write(f.root, "docs/docs.json", JSON.stringify({
      name: "Locale ownership fixture",
      navigation: { languages: [
        nav("en", "English navigation", ["index", "target", "fallback", "guide/zh-TW/topic"]),
        nav("zh-Hant", "繁體導覽", ["zh-TW/index", "zh-TW/target", "zh-TW/fallback", { group: "Nested", pages: ["zh-TW/guide/zh-TW/topic"] }]),
      ] },
      redirects: [
        { source: "/old", destination: "/target#part" },
        { source: "/missing-translation", destination: "/fallback" },
        { source: "/zh-TW/explicit", destination: "/zh-TW/target#part" },
        { source: "/old-root", destination: "/" },
      ],
    }));
    for (const prefix of ["", "zh-TW/"]) {
      for (const rel of ["AGENTS.md", ".i18n/hidden.md", ".generated/hidden.mdx", "assets/hidden.md", ".hidden/page.md"]) {
        write(f.root, `docs/${prefix}${rel}`, "# Ignored source\n");
      }
    }

    // Full mode exercises collection-derived indexes and redirects, not just the
    // surviving files after duplicate HTML writes have overwritten one another.
    const built = f.build({ DOCS_SITE_ARTIFACT_MODE: "full" });
    assert.equal(built.status, 0, built.stderr);
    assert.equal(Number(built.stdout.match(/built (\d+) pages/)?.[1]), 11, built.stdout);

    const site = path.join(f.root, "dist/docs-site");
    const read = (rel) => fs.readFileSync(path.join(site, rel), "utf8");
    const html = (route) => read(`${route === "/" ? "" : route.slice(1) + "/"}index.html`);
    const sitemapRoutes = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    assert.deepEqual(sitemapRoutes.sort(), [...englishRoutes, ...localeRoutes].sort());
    const llmsRoutes = [...read("llms.txt").split("## Documentation Index\n")[1].matchAll(/\]\(([^)]+)\)/g)].map((m) => new URL(m[1]).pathname);
    assert.deepEqual(llmsRoutes.sort(), [...englishRoutes].sort());
    assert.equal(read("llms.txt"), read(".well-known/llms.txt"));

    for (const [source, content] of Object.entries({ ...english, ...translations })) {
      assert.equal(read(source.replace(/\.mdx$/, ".md")), content, source);
    }
    for (const route of englishRoutes) assert.match(html(route), /<html lang="en"/);
    for (const route of localeRoutes) {
      assert.ok(html(route).includes('<html lang="zh-TW"'), route);
      assert.ok(html(route).includes(`<link rel="canonical" href="${origin}${route}">`), route);
    }
    const quickNav = html("/zh-TW/target").match(/<nav class="docs-quick-nav"[^>]*>([\s\S]*?)<\/nav>/)[1];
    assert.ok(quickNav.includes(`href="${base}/zh-TW"`), "Overview stays in the current language");
    assert.ok(html("/").includes(`href="${base}/target">Read the target</a>`), "homepage source links receive the base path once");
    assert.ok(html("/").includes(`src="${base}/assets/example.png"`), "homepage images receive the base path once");
    const chinese = html("/zh-TW/target");
    const sidebar = chinese.match(/<aside class="sidebar">([\s\S]*?)<\/aside>/)[1];
    assert.ok(sidebar.includes("繁體導覽"));
    assert.ok(sidebar.includes(`class="nav-link active" href="${base}/zh-TW/target"`));
    assert.ok(sidebar.includes(`href="${base}/zh-TW/guide/zh-TW/topic"`));
    assert.ok(!sidebar.includes("English fallback"), "untranslated entries stay out of locale navigation");
    assert.ok(chinese.includes("搜尋文件"));
    assert.ok(chinese.includes("本頁內容"));
    assert.ok(chinese.includes("加入 Discord"));
    assert.ok(html("/zh-TW").includes("不同的 AI，同一個專案，同一個團隊。"));
    assert.ok(html("/").includes("繁體中文"));
    assert.ok(html("/").includes("🇹🇼"));
    assert.ok(chinese.includes(`href="${base}/zh-TW/target#part">Translated</a>`) || chinese.includes(`href="${base}/target#part">Translated</a>`));
    assert.ok(chinese.includes(`href="${base}/fallback">Fallback</a>`));
    assert.ok(chinese.includes(`href="${base}/fallback">Explicit fallback</a>`));
    assert.ok(html("/fallback").includes(`href="${base}/zh-TW/" data-locale-option`), "picker falls back to locale home");
    assert.ok(chinese.includes(`hreflang="en" href="${origin}/target"`));
    assert.match(html("/__elements"), /noindex,nofollow/);

    for (const rel of ["AGENTS/index.html", "zh-TW/AGENTS/index.html", "zh-TW.md", "zh-TW/fallback/index.html", "assets/hidden/index.html", "zh-TW/.i18n/hidden.md"]) {
      assert.equal(fs.existsSync(path.join(site, rel)), false, rel);
    }
    const redirects = JSON.parse(fs.readFileSync(path.join(f.root, "dist/docs-markdown-redirects.json"), "utf8"));
    for (const prefix of [...new Set(["", "/docs", base])]) {
      for (const [alias, destination, markdown] of [
        ["/old", "/target#part", "/target.md#part"],
        ["/zh-TW/old", "/zh-TW/target#part", "/zh-TW/target.md#part"],
        ["/zh-TW/explicit", "/zh-TW/target#part", "/zh-TW/target.md#part"],
        ["/zh-TW/missing-translation", "/fallback", "/fallback.md"],
        ["/zh-TW/old-root", "/zh-TW", "/zh-TW/index.md"],
      ]) {
        assert.ok(html(prefix + alias).includes(`location.replace(${JSON.stringify(base + destination)})`), prefix + alias);
        assert.equal(redirects[`${prefix}${alias}/index.html`.slice(1)], markdown);
      }
    }
    for (const target of Object.values(redirects)) {
      assert.ok(fs.existsSync(path.join(site, new URL(target, origin).pathname)), target);
    }
  });
}
