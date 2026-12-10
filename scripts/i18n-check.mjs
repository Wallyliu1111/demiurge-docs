import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter } from "../lib/docs-markdown.mjs";
import { sourceHash } from "./docs-site/translated-component-anchors.mjs";
import { ignoredDocDirs, ignoredDocFiles } from "./docs-site/config.mjs";

export { sourceHash };

const translationDir = "zh-TW";

function englishSources(docsRoot, dir = "") {
  const result = [];
  for (const entry of fs.readdirSync(path.join(docsRoot, dir), { withFileTypes: true })) {
    const rel = dir ? `${dir}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (!dir && (entry.name === translationDir || ignoredDocDirs.has(entry.name))) continue;
      result.push(...englishSources(docsRoot, rel));
    } else if (/\.mdx?$/u.test(entry.name) && !ignoredDocFiles.has(entry.name)) {
      result.push(rel);
    }
  }
  return result.sort();
}

function translationPages(docsRoot, dir = translationDir) {
  const result = [];
  const base = path.join(docsRoot, dir);
  if (!fs.existsSync(base)) return result;
  for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) result.push(...translationPages(docsRoot, rel));
    else if (/\.mdx?$/u.test(entry.name) && !ignoredDocFiles.has(entry.name)) result.push(rel.slice(translationDir.length + 1));
  }
  return result.sort();
}

export function checkTranslations(docsRoot) {
  const missing = [];
  const stale = [];
  // config.mjs maps the docs.json language "zh-Hant" to the zh-TW folder.
  const languages = JSON.parse(fs.readFileSync(path.join(docsRoot, "docs.json"), "utf8")).navigation?.languages ?? [];
  if (!languages.some((entry) => entry.language === "zh-Hant")) missing.push("docs.json:zh-Hant");
  for (const rel of englishSources(docsRoot)) {
    const translated = path.join(docsRoot, translationDir, rel);
    if (!fs.existsSync(translated)) {
      missing.push(rel);
      continue;
    }
    const english = fs.readFileSync(path.join(docsRoot, rel), "utf8");
    const recorded = parseFrontmatter(fs.readFileSync(translated, "utf8")).data["x-i18n"]?.source_hash;
    if (recorded !== sourceHash(english)) stale.push(rel);
  }
  const sources = new Set(englishSources(docsRoot));
  const orphans = translationPages(docsRoot).filter((rel) => !sources.has(rel));
  return { missing, stale, orphans };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { missing, stale, orphans } = checkTranslations(path.resolve(process.argv[2] ?? "docs"));
  for (const rel of missing) console.error(`missing zh-TW translation: ${rel}`);
  for (const rel of stale) console.error(`stale zh-TW translation: ${rel}`);
  for (const rel of orphans) console.error(`orphan zh-TW translation (no English source): ${rel}`);
  if (missing.length || stale.length || orphans.length) process.exit(1);
  console.log("i18n check passed");
}
