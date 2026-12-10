import { homeStringsForLocale, escapeUiText } from "./home-strings.mjs";

export function docsQuickNav(slug, icon, locale = "en") {
  const [heading, overview, install, signIn, firstProject, agents, documentation] = homeStringsForLocale(locale).navigation;
  const links = [[overview, "index", "book-open"], [install, "start/install", "download"], [signIn, "start/sign-in", "key-round"], [firstProject, "start/first-project", "folder-open"], [agents, "concepts/agents", "users"]];
  return `<nav class="docs-quick-nav" aria-label="${escapeUiText(heading)}"><h2>${escapeUiText(heading)}</h2>${links.map(([label, path, glyph]) => `<a class="nav-link${slug === path ? " active" : ""}" href="/${path}"${slug === path ? ' aria-current="page"' : ""}>${icon(glyph)}<span>${escapeUiText(label)}</span></a>`).join("")}</nav><p class="docs-nav-label">${escapeUiText(documentation)}</p>`;
}
