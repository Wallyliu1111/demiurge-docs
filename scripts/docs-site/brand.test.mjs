import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { localeFlags, localeLabels } from "./config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
// Built from fragments so this file does not match its own rule.
const banned = new RegExp(["open" + "claw", "mol" + "ty", "claw" + "hub", "claw" + "d", "#ef67" + "4c", "#f565" + "4a"].join("|"), "i");

function walk(dir, accept, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "pagefind" || entry.name === "test-fixtures") continue;
      walk(full, accept, out);
    } else if (accept(full)) out.push(full);
  }
  return out;
}

function offenders(files) {
  return files.filter((f) => banned.test(fs.readFileSync(f, "utf8"))).map((f) => path.relative(root, f));
}

const textFile = /\.(mjs|js|ts|css|json|md|mdx|html|svg|txt|yml|yaml)$/i;

test("no brand marks of the upstream project in source", () => {
  const files = ["scripts", "lib", "docs"].flatMap((d) => walk(path.join(root, d), (f) => textFile.test(f)));
  assert.deepEqual(offenders(files), []);
});

test("no brand marks of the upstream project in build output", () => {
  const out = path.join(root, "dist/docs-site");
  assert.ok(fs.existsSync(out), "run npm run docs:build first");
  const files = walk(out, (f) => /\.(html|css|js)$/.test(f));
  assert.ok(files.length > 0);
  assert.deepEqual(offenders(files), []);
});

test("only permissive fonts", () => {
  const dir = path.join(root, "scripts/docs-site/fonts");
  const names = fs.readdirSync(dir);
  for (const n of names) assert.match(n, /^(Inter|JetBrainsMono)-/, n);
  assert.ok(names.includes("Inter-LICENSE.txt"));
  assert.ok(names.includes("JetBrainsMono-LICENSE.txt"));
  assert.ok(names.some((n) => /^Inter-.*\.woff2$/.test(n)));
});

test("locales are en and zh-TW", () => {
  assert.deepEqual(Object.keys(localeLabels), ["en", "zh-TW"]);
  assert.equal(localeFlags["zh-TW"], "🇹🇼");
});
