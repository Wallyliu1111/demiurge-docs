import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const sources = [...fs.readdirSync(dir).filter((n) => /\.(css|mjs)$/.test(n) && !/\.test\.mjs$|^smoke\.mjs$/.test(n)).map((n) => path.join(dir, n)),
  ...fs.readdirSync(path.join(dir, "design")).filter((n) => n.endsWith(".css")).map((n) => path.join(dir, "design", n))];
// Token definitions may hold the raw gold; everything else must follow var(--brand).
const tokenFiles = new Set(["tokens.css", "docs-layout.css", "build.mjs"]);

test("gold gradient colours follow --brand instead of hard-coded hex", () => {
  for (const file of sources) {
    if (tokenFiles.has(path.basename(file))) continue;
    const text = fs.readFileSync(file, "utf8");
    assert.ok(!/#(?:be945e|4a3410|3a2a10)\b/i.test(text), `${path.relative(dir, file)} hard-codes a gold gradient colour`);
  }
  const layout = fs.readFileSync(path.join(dir, "site-layout.css"), "utf8");
  assert.match(layout, /\.community-invite__header[^}]*linear-gradient\([^}]*var\(--brand\)/);
  assert.match(layout, /\.home-discord-art[^}]*linear-gradient\([^}]*var\(--brand\)/);
});
