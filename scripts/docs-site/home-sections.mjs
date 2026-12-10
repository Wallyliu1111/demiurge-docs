import { homeStringsForLocale, escapeUiText } from "./home-strings.mjs";

export function communitySection(icon, locale = "en") {
  const [heading, description, join] = homeStringsForLocale(locale).community;
  return `<section class="home-community" aria-labelledby="community"><h2 id="community">${escapeUiText(heading)}</h2><div class="home-discord"><div class="home-discord-copy"><p>${escapeUiText(description)}</p><a class="home-discord-button" href="https://discord.gg/G8gYRp2UxY">${escapeUiText(join)} ${icon('arrow-right')}</a></div><div class="home-discord-art" aria-hidden="true"><img src="/assets/logo.png" alt="" width="192" height="192" loading="lazy" decoding="async"></div></div></section>`;
}
