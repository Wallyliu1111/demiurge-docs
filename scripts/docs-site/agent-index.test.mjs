import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fixture } from "./test-helpers/redirect-fixture.mjs";

test("llms.txt and robots.txt promise only the .md twins, not Accept negotiation", (t) => {
  const f = fixture(t, [], { "alpha.md": "# Alpha\n\nText.\n" });
  const built = f.build({ DOCS_SITE_ARTIFACT_MODE: "full" });
  assert.equal(built.status, 0, built.stderr);
  const site = path.join(f.root, "dist/docs-site");
  for (const name of ["llms.txt", "robots.txt"]) {
    const text = fs.readFileSync(path.join(site, name), "utf8");
    assert.ok(!/Accept: text\/markdown/i.test(text), `${name} must not mention Accept: text/markdown`);
    assert.ok(/\.md/.test(text), `${name} must mention .md URLs`);
  }
  assert.match(fs.readFileSync(path.join(site, "llms.txt"), "utf8"), /https:\/\/docs\.taiwansi\.org\/start\/install\.md/);
});
