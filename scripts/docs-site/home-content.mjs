import { parseDocument } from "htmlparser2";

// Present the source-owned quick links first on the landing page. Keep all prose,
// links and anchors. Slice original HTML so this does not become a second renderer.
export function homeContentHtml(html) {
  const cards = parseDocument(html, { withStartIndices: true, withEndIndices: true }).children.find((node) => node.name === "div"
    && node.attribs.class?.split(/\s+/).includes("oc-card-grid"));
  if (!cards) return html;
  return html.slice(cards.startIndex, cards.endIndex + 1)
    + `<div class="home-intro">${html.slice(0, cards.startIndex)}</div>`
    + html.slice(cards.endIndex + 1);
}
