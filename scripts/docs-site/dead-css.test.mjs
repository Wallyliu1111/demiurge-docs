import assert from "node:assert/strict";
import { test } from "node:test";
import { siteCss } from "./site-css.mjs";

// Feature CSS for removed home sections (channels, guides, capabilities, hero search),
// the maturity badges and the oc-hero / oc-section / oc-segmented blocks matched no markup.
const removed = ["maturity-", "home-channel", "home-guide", "home-capabilit", "home-community-link", "home-community-grid", "home-directory", "home-setup", "home-section-heading", "home-text-link", "hero-search", "hero-eyebrow", "hero-description", "oc-hero", "oc-section", "oc-segmented", "oc-eyebrow", "oc-action-icon", "page-support"];

test("removed feature selector families do not reappear in the built CSS", () => {
  const css = siteCss();
  for (const family of removed) {
    assert.ok(!new RegExp(`\\.${family}`).test(css), `built CSS still styles .${family}*`);
  }
});
