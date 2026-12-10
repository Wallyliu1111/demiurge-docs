import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const repo = fileURLToPath(new URL("../../../", import.meta.url));

export function write(root, name, content) {
  const file = path.join(root, name);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

export function run(root, script, env = {}, imports = [], options = {}) {
  return spawnSync(process.execPath, [
    "--import", pathToFileURL(path.join(root, "no-network.mjs")).href,
    ...imports.flatMap((file) => ["--import", pathToFileURL(file).href]),
    path.join(repo, "scripts/docs-site", script),
    ...(options.args ?? []),
  ], {
    cwd: root,
    env: { PATH: process.env.PATH, ...env },
    encoding: "utf8",
    maxBuffer: 8 * 1024 * 1024,
    timeout: options.timeout,
  });
}

export function fixture(t, redirects = [], sources = {}, basePath = "") {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "openclaw-markdown-redirect-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  write(root, "no-network.mjs", 'globalThis.fetch = () => { throw new Error("Unexpected outbound fetch"); };\n');
  fs.mkdirSync(path.join(root, "scripts"));
  const docsSite = path.join(repo, "scripts/docs-site");
  const fixtureDocsSite = path.join(root, "scripts/docs-site");
  try {
    fs.symlinkSync(docsSite, fixtureDocsSite, "dir");
  } catch (error) {
    if (error.code !== "EPERM") throw error;
    fs.symlinkSync(docsSite, fixtureDocsSite, "junction");
  }
  write(root, "docs/docs.json", JSON.stringify({
    name: "Redirect fixture",
    navigation: { languages: ["en", "de", "fr"].map((language) => ({ language, tabs: [] })) },
    redirects,
  }));
  for (const [name, content] of Object.entries({ "index.md": "# Root\n", ...sources })) {
    write(root, `docs/${name}`, content);
  }
  const env = { DOCS_SITE_ARTIFACT_MODE: "shell", DOCS_SITE_BASE_PATH: basePath };
  const build = (extra = {}) => run(root, "build.mjs", { ...env, ...extra });
  return { root, build };
}
