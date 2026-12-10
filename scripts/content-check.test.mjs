import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { checkMarkdown } from "./content-check.mjs";

const cli = path.join(path.dirname(fileURLToPath(import.meta.url)), "content-check.mjs");

function tempDocs(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "content-check-"));
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), text);
  }
  return dir;
}

const lines = (problems) => problems.map((p) => p.line);

test("flags banned words", () => {
  const cases = [
    "The God agent manages everything.",
    "Each project has a leader.",
    "Executors run the stages.",
    "Check the price first.",
    "We sell licenses.",
    "You can purchase a plan.",
    "Switch account when the quota runs out.",
    "Turn on account switching.",
    "Pricing is simple.",
    "The site is based on Open" + "Claw.",
    "Ask Mol" + "ty for help.",
    "Find it on Claw" + "Hub.",
    "額度用完換帳號。",
    "專案代理（Leader）負責排流程。",
    "總管會分派工作。",
    "It costs $5 a month.",
  ];
  for (const text of cases) {
    const problems = checkMarkdown(text);
    assert.ok(problems.length > 0, `expected a problem in: ${text}`);
    assert.deepEqual(lines(problems).slice(0, 1), [1], text);
  }
  // line numbers count the frontmatter
  const doc = "---\ntitle: \"Agents\"\n---\n\nFirst line.\n\nThe Leader plans the flow.\n";
  assert.deepEqual(lines(checkMarkdown(doc)), [7]);

  // CLI prints file:line and exits 1
  const dir = tempDocs({ "start/a.md": doc, "zh-TW/b.mdx": "主代理\n\n額度用完換帳號\n", "notes.txt": "God" });
  const run = spawnSync(process.execPath, [cli, dir], { encoding: "utf8" });
  assert.equal(run.status, 1);
  assert.match(run.stdout, /start[\\/]a\.md:7:/);
  assert.match(run.stdout, /zh-TW[\\/]b\.mdx:3:/);
  assert.doesNotMatch(run.stdout, /notes\.txt/);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("flags a Google sign-in sentence without \"license\"", () => {
  const bad = "Intro.\n\nThe first time Demiurge opens, sign in with Google.\nThen pick a folder.\n";
  assert.deepEqual(lines(checkMarkdown(bad)), [3]);
  // each list item stands alone
  const list = "- Sign in with Google.\n- Your license is free.\n";
  assert.deepEqual(lines(checkMarkdown(list)), [1]);
  // a heading stands alone
  assert.deepEqual(lines(checkMarkdown("## Sign in with Google\n")), [1]);
  // frontmatter lines stand alone
  assert.deepEqual(lines(checkMarkdown("---\nsummary: \"Sign in with Google\"\ntitle: \"Your license\"\n---\n")), [2]);
  // zh-TW: needs 授權 (or license)
  assert.deepEqual(lines(checkMarkdown("第一次打開時，用 Google 登入。\n")), [1]);
});

test("passes clean text", () => {
  const clean = [
    "---",
    "title: \"Sign in and your license\"",
    "summary: \"Sign in with Google to activate your Demiurge license.\"",
    "read_when:",
    "  - You open Demiurge for the first time",
    "---",
    "",
    "Click **Sign in with Google** to activate your free Demiurge early-access license.",
    "This is not a model account.",
    "",
    "- A Google account, to activate your free Demiurge early-access license.",
    "",
    "Demiurge is free during early access. Pricing may change later.",
    "",
    "The Main Agent, the Project Agent and Execution Agents work as one team.",
    "Install [Antigravity](https://antigravity.google) and sign in with your own account.",
    "",
    "第一次打開時，用 Google 登入，啟用 Demiurge 的授權。之後的價格可能改變。",
    "Questions: wallyliu0108@gmail.com",
  ].join("\n");
  assert.deepEqual(checkMarkdown(clean), []);

  const dir = tempDocs({ "index.md": clean, "zh-TW/index.md": "主代理、專案代理、執行代理。\n" });
  const run = spawnSync(process.execPath, [cli, dir], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stdout + run.stderr);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("x-i18n source_component_anchors in frontmatter do not count as Google mentions", () => {
  const text = '---\ntitle: "x"\nx-i18n:\n  source_component_anchors: [["stepOpen","click-sign-in-with-google"]]\n---\n\n正文。\n';
  assert.deepEqual(checkMarkdown(text), []);
});
