import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { siteJs } from "./site-js.mjs";

test("runtime identity hashes the executed source, including lazy dependencies", () => {
  const js = siteJs();
  const [header, ...lines] = js.split("\n");
  const source = lines.join("\n");
  const hash = createHash("sha256").update(source).digest("hex").slice(0, 12);
  assert.equal(header, `const docsRuntimeRelease="js-${hash}";`);
  assert.match(source, /pele-[a-f0-9]{12}\.js/);
});
