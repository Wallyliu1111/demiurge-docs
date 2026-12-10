#!/usr/bin/env node
// Content rules for the Demiurge docs (English and zh-TW).
// Usage: node scripts/content-check.mjs <dir>   checks every .md/.mdx under <dir>, prints file:line per problem, exits 1 on any.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ALLOWED_PRICING = ["Pricing may change later", "之後的價格可能改變"];
const ALLOWED_EMAIL = "wallyliu0108@gmail.com";

// The upstream docs site's names and colours, spelled in pieces so this file does not contain them.
const MARKS = new RegExp(["open" + "claw", "mol" + "ty", "claw" + "hub", "cla" + "wd", "#ef6" + "74c", "#f56" + "54a"].join("|"), "i");

// Checked on every line (frontmatter and code included). Applied after the allowed pricing sentences are removed.
const LINE_RULES = [
  [/\b(?:gods?|leaders?|leadership|executors?)\b/i, "internal role name (use Main Agent, Project Agent, Execution Agent)"],
  [/總管/, "retired role word (use 主代理／專案代理／執行代理)"],
  [/\b(?:prices?|priced)\b|pricing/i, "price word (only \"Pricing may change later\" is allowed)"],
  [/\b(?:sell|sells|selling|sellers?|sold|resell\w*)\b/i, "sell word"],
  [/\bpurchas(?:e|es|ed|ing)\b/i, "purchase word"],
  [/價格|售價|定價|價錢|販售|出售|銷售|購買|開賣/, "price word (only 之後的價格可能改變 is allowed)"],
  [/(?:US\$|NT\$|\$|€|£|¥)\s?\d|\d[\d,.]*\s?(?:USD|TWD|NTD|美元|美金|台幣)/, "price figure"],
  [/\bswitch(?:es|ed|ing)?\s+(?:(?:to\s+)?(?:the|your|an?|another)\s+)?accounts?\b|\baccounts?[\s-]+switch\w*|quick[\s-]?switch/i, "account switching"],
  [/換帳號|帳號切換/, "account switching"],
  [MARKS, "mark of the upstream docs site"],
  [/\bWB_[A-Z0-9_]+|\bfuses?\b|remote[\s-]debugging|--inspect\b/i, "license-bypass detail"],
  [/\/Users\//, "personal path"],
];
const EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;

/** Problems in one Markdown text: [{ line, message }] with 1-based line numbers. */
export function checkMarkdown(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const problems = [];

  lines.forEach((raw, i) => {
    const line = ALLOWED_PRICING.reduce((s, ok) => s.split(ok).join(""), raw);
    for (const [re, message] of LINE_RULES) {
      const m = line.match(re);
      if (m) problems.push({ line: i + 1, message: `${message}: "${m[0]}"` });
    }
    for (const m of line.matchAll(EMAIL)) {
      if (m[0].toLowerCase() !== ALLOWED_EMAIL) problems.push({ line: i + 1, message: `email address: "${m[0]}"` });
    }
  });

  for (const unit of units(lines)) {
    const hit = unit.findIndex((u) => /google/i.test(stripUrls(u.text)));
    if (hit !== -1 && !unit.some((u) => /licen[cs]e|授權/i.test(u.text))) {
      problems.push({ line: unit[hit].line, message: "mentions Google without \"license\" (or 授權) in the same paragraph" });
    }
  }
  return problems.sort((a, b) => a.line - b.line);
}

// Paragraph-like units for the Google rule: each frontmatter line, each heading, each list item, each table row,
// and each run of other non-blank lines.
function units(lines) {
  const out = [];
  let current = [];
  const flush = () => {
    if (current.length) out.push(current);
    current = [];
  };
  let start = 0;
  if (lines[0] === "---") {
    const end = lines.indexOf("---", 1);
    if (end !== -1) {
      for (let i = 1; i < end; i++) if (!/^\s+source_component_anchors:/.test(lines[i])) out.push([{ line: i + 1, text: lines[i] }]);
      start = end + 1;
    }
  }
  for (let i = start; i < lines.length; i++) {
    const text = lines[i];
    const entry = { line: i + 1, text };
    if (!text.trim()) flush();
    else if (/^\s{0,3}#{1,6}\s/.test(text) || /^\s*\|/.test(text)) {
      flush();
      out.push([entry]);
    } else if (/^\s*(?:[-*+]|\d+[.)])\s+/.test(text)) {
      flush();
      current.push(entry);
    } else current.push(entry);
  }
  flush();
  return out;
}

function stripUrls(text) {
  return text.replace(/https?:\/\/\S+/g, "").replace(/\]\([^)]*\)/g, "]").replace(/\b(?:href|src)="[^"]*"/g, "");
}

function markdownFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return markdownFiles(full);
    return /\.mdx?$/.test(entry.name) ? [full] : [];
  }).sort();
}

/** Problems in every .md/.mdx under dir: [{ file, line, message }]. */
export function checkDir(dir) {
  return markdownFiles(dir).flatMap((file) =>
    checkMarkdown(fs.readFileSync(file, "utf8")).map((p) => ({ file, ...p })),
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2];
  if (!dir) {
    console.error("usage: node content-check.mjs <dir>");
    process.exit(2);
  }
  const problems = checkDir(dir);
  for (const p of problems) console.log(`${p.file}:${p.line}: ${p.message}`);
  if (problems.length) {
    console.log(`${problems.length} problem(s)`);
    process.exit(1);
  }
  console.log("content-check: no problems");
}
