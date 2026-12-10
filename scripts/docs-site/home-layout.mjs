import { releaseStripHtml } from "./release-announcement.mjs";
import { parseDocument } from "htmlparser2";
import { communitySection } from "./home-sections.mjs";
import { homeContentHtml } from "./home-content.mjs";
import { homeStringsForLocale, escapeUiText } from "./home-strings.mjs";

// Compose the landing page from the source page: heading, release strip, the first
// card grid as quick links, then every remaining block in source order.
export function homeLayoutHtml(source, icon, release = null, locale = "en") {
  const copy = homeStringsForLocale(locale);
  const html = homeContentHtml(source);
  const nodes = parseDocument(html, { withStartIndices: true, withEndIndices: true }).children;
  const tags = nodes.filter((node) => node.type === "tag");
  const slice = (node) => html.slice(node.startIndex, node.endIndex + 1);
  const firstHeading = tags.find((node) => node.name === "h2");
  const introEnd = firstHeading?.startIndex ?? html.length;
  const introNodes = tags.filter((node) => node.startIndex < introEnd);
  const quickLinks = introNodes.find((node) => node.attribs.class?.split(/\s+/).includes("oc-card-grid"));
  const introduction = introNodes.filter((node) => node !== quickLinks && true).map(slice).join("\n");
  const headings = tags.filter((node) => node.name === "h2");
  const sections = headings.map((node, index) => html.slice(node.startIndex, headings[index + 1]?.startIndex ?? html.length));

  return `<div class="home-layout">
<section class="home-heading" aria-labelledby="docs-title">
  <div class="home-heading-copy"><h1 id="docs-title">Demiurge</h1><p class="home-description">${copy.tagline.map((text) => `<span>${escapeUiText(text)}</span>`).join("")}</p></div>
</section>
${releaseStripHtml(release, icon, locale)}
${quickLinks ? `<div class="home-quick-links">${slice(quickLinks)}</div>` : ""}
<div class="home-about">${introduction}</div>
${sections.map((section) => `<section class="home-reading-section">${section}</section>`).join("\n")}
${communitySection(icon, locale)}
</div>`;
}
