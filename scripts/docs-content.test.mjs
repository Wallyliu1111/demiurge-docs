import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { checkDir } from "./content-check.mjs";
import { checkTranslations } from "./i18n-check.mjs";

const docs = fileURLToPath(new URL("../docs", import.meta.url));

test("every English doc has a current zh-TW translation", () => {
  const { missing, stale } = checkTranslations(docs);
  assert.deepEqual({ missing, stale }, { missing: [], stale: [] });
});

test("the real docs pass the content check", () => {
  assert.deepEqual(checkDir(docs), []);
});
