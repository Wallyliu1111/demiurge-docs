#!/usr/bin/env node
// Smoke check of the built site in dist/docs-site. Run `npm run docs:build` first.
import fs from "node:fs";
import path from "node:path";
import { DomUtils, parseDocument } from "htmlparser2";

import { localeFlags, localeLabels } from "./config.mjs";
import { chromeStrings } from "./chrome-strings.mjs";
import { homeStrings } from "./home-strings.mjs";
import { pagefindAssetDir } from "./pagefind-assets.mjs";
import { editSourceUrlForPage } from "./edit-source.mjs";
import { parseFrontmatter } from "../../lib/docs-markdown.mjs";

const root = process.cwd();
const site = path.join(root, "dist", "docs-site");
const docsDir = path.join(root, "docs");
const origin = (process.env.DOCS_SITE_CANONICAL_ORIGIN
  ?? (process.env.DOCS_SITE_CNAME ? `https://${process.env.DOCS_SITE_CNAME}` : "https://docs.taiwansi.org")).replace(/\/$/, "");
const shellOnly = (process.env.DOCS_SITE_ARTIFACT_MODE ?? "full") === "shell";
const basePath = `/${(process.env.DOCS_SITE_BASE_PATH ?? "").replace(/^\/+|\/+$/g, "")}`.replace(/^\/$/, "");
const fail = (message) => { throw new Error(message); };
const read = (rel) => fs.readFileSync(path.join(site, rel), "utf8");
const all = (html, predicate) => DomUtils.findAll(predicate, parseDocument(html).children);
const hrefs = (html, selector) => all(html, (node) => node.name === "a" && selector(node)).map((node) => node.attribs.href);

if (!fs.existsSync(site)) fail("dist/docs-site is missing: run npm run docs:build first");

// Locale metadata and shared strings.
for (const locale of Object.keys(localeLabels)) {
  if (!localeFlags[locale]) fail(`locale metadata: missing flag for ${locale}`);
  if (!chromeStrings[locale]) fail(`chrome strings: missing ${locale}`);
  if (!homeStrings[locale]) fail(`home strings: missing ${locale}`);
}
if (localeFlags["zh-TW"] !== "🇹🇼") fail("locale metadata: zh-TW flag must be the Taiwan flag");

// Required files.
const required = [
  "index.html", "robots.txt", "llms.txt", "sitemap.xml", "docs-search.json",
  "assets/docs-site.css", "assets/docs-site.js", "assets/logo.png", "assets/favicon-32.png",
  "assets/apple-touch-icon.png", "assets/og-card.png", "assets/fonts/Inter-400.woff2",
];
if (!shellOnly) required.push(`${pagefindAssetDir}/pagefind.js`);
for (const rel of required) if (!fs.existsSync(path.join(site, rel))) fail(`missing ${rel}`);
// Search query aliases must be about Demiurge, not the upstream product's channels and gateway.
if (/telegram|tdlib|socket mode|\bgateway\b/i.test(fs.readFileSync(path.join(site, "assets/docs-site.js"), "utf8"))) fail("docs-site.js still carries upstream search aliases");
// The site loads only pagefind.js; the bundled UI files are unused and carry third-party contributor emails.
for (const name of ["pagefind-ui.js", "pagefind-ui.css", "pagefind-component-ui.js", "pagefind-component-ui.css", "pagefind-modular-ui.js", "pagefind-modular-ui.css"]) {
  if (fs.existsSync(path.join(site, pagefindAssetDir, name))) fail(`unused pagefind UI file shipped: ${name}`);
}

// Cloudflare Workers assets: the __elements fixture page must not be deployed.
const assetsIgnore = fs.existsSync(path.join(site, ".assetsignore")) ? read(".assetsignore").split("\n").map((line) => line.trim()) : [];
for (const entry of ["__elements", "__elements/"]) if (!assetsIgnore.includes(entry)) fail(`.assetsignore must list ${entry}`);
// The deploy config serves slashless routes from folder/index.html.
const wrangler = JSON.parse(fs.readFileSync(path.join(root, "wrangler.jsonc"), "utf8"));
if (wrangler.assets?.html_handling !== "drop-trailing-slash") fail("wrangler.jsonc: assets.html_handling must be drop-trailing-slash");

const og = fs.readFileSync(path.join(site, "assets/og-card.png"));
if (og.readUInt32BE(16) !== 1200 || og.readUInt32BE(20) !== 630) fail("og-card.png must be 1200x630");

// Every built page.
const pages = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { if (entry.name !== "pagefind") walk(full); }
    else if (entry.name === "index.html") pages.push(path.relative(site, full));
  }
})(site);
const bannedHtml = [/googletagmanager|gtag\(|data-analytics/i, /cookie[- ]?consent|consent[- ]banner/i, /ask[- ]?ai/i];
for (const rel of pages) {
  const html = read(rel);
  if (!/<title>[^<]+<\/title>/i.test(html)) fail(`${rel}: missing title`);
  if (!html.includes('<meta name="theme-color" content="#be945e">')) fail(`${rel}: theme-color`);
  if (rel.startsWith("__elements")) continue;
  for (const pattern of bannedHtml) if (pattern.test(html)) fail(`${rel}: unexpected ${pattern}`);
  if (/\bundefined\b|\[object Object\]/.test(DomUtils.textContent(parseDocument(html)))) fail(`${rel}: placeholder text leaked`);
  if (!html.includes(`content="${origin}/assets/og-card.png"`)) fail(`${rel}: og:image must point at ${origin}/assets/og-card.png`);

  // Header, footer and social links.
  const header = html.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0] ?? fail(`${rel}: header missing`);
  const footer = html.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0] ?? fail(`${rel}: footer missing`);
  for (const [scope, label, links] of [
    [header, "header", ["https://taiwansi.org/demiurge/", "https://github.com/Wallyliu1111/Demiurge", "https://discord.gg/G8gYRp2UxY"]],
    [footer, "footer", ["https://taiwansi.org/demiurge/", "https://taiwansi.org/demiurge/privacy", "https://taiwansi.org/demiurge/terms", "https://github.com/Wallyliu1111/Demiurge", "https://discord.gg/G8gYRp2UxY"]],
  ]) {
    for (const link of links) if (!scope.includes(`href="${link}"`)) fail(`${rel}: ${label} is missing ${link}`);
  }
  const external = new Set(hrefs(html, (node) => /^https?:/.test(node.attribs.href ?? "")).map((href) => new URL(href).hostname));
  for (const host of external) {
    if (!["taiwansi.org", "github.com", "discord.gg", "docs.taiwansi.org", "chatgpt.com", "claude.ai", "antigravity.google", "docs.anthropic.com"].includes(host)) fail(`${rel}: unexpected external host ${host}`);
  }

  // Routes are slashless: no internal link may end in "/" except the root.
  for (const href of hrefs(html, (node) => node.attribs.href?.startsWith("/") && !node.attribs.href.startsWith("//"))) {
    const pathname = href.split(/[?#]/)[0];
    if (pathname.length > 1 && pathname.endsWith("/") && pathname !== `${basePath}/`) fail(`${rel}: internal link ${href} ends with a slash`);
  }

  // Internal links in the article body resolve to a built file. The sidebar quick links
  // point at the planned pages, which arrive with the real content.
  const article = html.match(/<main class="article"[\s\S]*?<\/main>/)?.[0] ?? "";
  for (const href of hrefs(article, (node) => node.attribs.href?.startsWith("/") && !node.attribs.href.startsWith("//"))) {
    let pathname = decodeURIComponent(href.split(/[?#]/)[0]);
    if (basePath && pathname.startsWith(basePath)) pathname = pathname.slice(basePath.length) || "/";
    const target = path.join(site, pathname);
    const ok = path.extname(pathname)
      ? fs.existsSync(target)
      : fs.existsSync(path.join(target, "index.html")) || fs.existsSync(`${target}.html`);
    if (!ok && !(shellOnly && pathname !== "/")) fail(`${rel}: dead internal link ${href}`);
  }
}

// Home page structure and edit links.
const home = read("index.html");
if (!home.includes('class="home-layout"')) fail("home: shared home layout is missing");
if (home.includes("docs-hero")) fail("home: the retired hero must not render");
if (!home.includes(homeStrings.en.tagline[0])) fail("home: tagline is missing");
if (!home.includes(`<link rel="canonical" href="${origin}/">`)) fail("home: canonical link");
if (home.includes('class="community-invite"') === false) fail("home: community invite card is missing");
if (!home.includes("Join the Demiurge community on Discord: ask questions, share flows, report bugs.")) fail("home: community invite copy");
for (const bad of ["x.com", "reddit.com", "tiktok.com", "linkedin.com", "instagram.com", "youtube.com"]) {
  if (home.includes(bad)) fail(`home: unexpected social link ${bad}`);
}
if (!/data-theme/.test(home)) fail("home: theme bootstrap missing");

for (const locale of Object.keys(localeLabels)) {
  if (locale === "en") continue;
  const dir = path.join(docsDir, locale);
  if (!fs.existsSync(dir)) continue;
  const html = read(`${locale}/index.html`);
  if (!html.includes(`<html lang="${locale}"`)) fail(`${locale}: html lang`);
  if (!html.includes(homeStrings[locale].tagline[0])) fail(`${locale}: localized tagline`);
}

// Source files: edit links, frontmatter and poison markers.
const sources = [];
(function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.mdx?$/.test(entry.name)) sources.push(path.relative(docsDir, full));
  }
})(docsDir);
for (const rel of sources) {
  const parsed = parseFrontmatter(fs.readFileSync(path.join(docsDir, rel), "utf8"));
  if (!parsed) continue;
  const route = rel.replace(/\.mdx?$/, "").replace(/(^|\/)index$/, "");
  const file = path.join(route, "index.html");
  if (!fs.existsSync(path.join(site, file))) continue;
  const expected = editSourceUrlForPage({ rel });
  if (expected && !read(file).includes(`href="${expected}"`)) fail(`${rel}: edit link ${expected} is missing`);
}

console.log(`docs smoke ok: ${pages.length} pages${shellOnly ? " (shell)" : ""}`);
