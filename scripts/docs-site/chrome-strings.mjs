export const chromeStrings = {
  en: {
    communityDismissLabel: "Dismiss and don't show again",
    communityTitle: "Community",
    communityBody: "Join the Demiurge community on Discord: ask questions, share flows, report bugs.",
    communityJoin: "Join Discord",
    onThisPage: "On this page",
  },
  "zh-TW": {
    communityDismissLabel: "關閉且不再顯示",
    communityTitle: "社群",
    communityBody: "加入 Demiurge 的 Discord 社群：提問、分享流程、回報問題。",
    communityJoin: "加入 Discord",
    onThisPage: "本頁內容",
  },
};

export function chromeStringsForLocale(locale) {
  return chromeStrings[locale] ?? chromeStrings.en;
}
