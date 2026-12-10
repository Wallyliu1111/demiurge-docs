// Renderer-owned homepage and navigation copy. Article translations remain source-owned.
// Tests require every locale to provide every field.
export const homeStrings = {
  en: {
    tagline: ["Different AIs. One project. One team.", "The best practice for pstack automation."],
    community: ["Community", "Join the Demiurge community on Discord: ask questions, share flows, report bugs.", "Join us on Discord"],
    navigation: ["Get started", "Overview", "Install", "Sign in and your license", "Your first project", "Agents and roles", "Documentation"],
    controls: ["Search documentation", "Toggle theme", "Toggle navigation menu", "Close menu", "Back to all documentation"],
    release: ["New release", "Read release notes", "See what’s new in this release.", "Latest", "Latest release:"],
  },
  "zh-TW": {
    tagline: ["不同的 AI，同一個專案，同一個團隊。", "pstack 自動化的最佳實踐。"],
    community: ["社群", "加入 Demiurge 的 Discord 社群：提問、分享流程、回報問題。", "加入 Discord"],
    navigation: ["開始使用", "概覽", "安裝", "登入與授權", "你的第一個專案", "代理與角色", "文件"],
    controls: ["搜尋文件", "切換主題", "展開或收合導覽選單", "關閉選單", "返回所有文件"],
    release: ["新版本", "閱讀版本說明", "了解此版本的新功能。", "最新", "最新版本："],
  },
};

export function homeStringsForLocale(locale) {
  return homeStrings[locale] ?? homeStrings.en;
}

export function escapeUiText(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
