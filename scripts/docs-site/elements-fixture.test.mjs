import assert from "node:assert/strict";
import { test } from "node:test";
import { elementsFixture } from "./elements-fixture.mjs";

test("the elements fixture uses Demiurge samples, not upstream gateway or channel text", () => {
  for (const word of [/gateway/i, /telegram/i, /slack/i, /heartbeat/i, /channel/i, /plugin/i, /openai/i, /\bSKILL\.md/, /onboard/i, /\bR2\b/, /Worker router/i, /demiurge (status|logs|config|models|skills)/i]) {
    assert.ok(!word.test(elementsFixture), `fixture still carries ${word}`);
  }
  for (const word of ["Flow", "CLI", "agent"]) assert.ok(elementsFixture.includes(word), `fixture should mention ${word}`);
});

test("fixture links point at real docs routes", () => {
  const known = new Set(["/start/install", "/start/first-project", "/concepts/flows", "/concepts/agents", "/clis/claude-code", "/help/troubleshooting", "/help/faq", "/releases/v0.1.19"]);
  for (const [, href] of elementsFixture.matchAll(/(?:href|\]\()="?(\/[a-z0-9/._-]+)/g)) {
    if (href.startsWith("/assets/")) continue;
    assert.ok(known.has(href), `fixture links to unknown route ${href}`);
  }
});
