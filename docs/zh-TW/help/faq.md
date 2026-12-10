---
title: "常見問題"
summary: "關於 Demiurge、它的授權和代理 CLI 的常見問題，簡短回答。"
read_when:
  - 你在安裝 Demiurge 之前或之後，有個簡單的問題
x-i18n:
  source_path: help/faq.md
  source_component_anchors: [["accordionOpen","is-demiurge-free"],["accordionOpen","is-the-google-sign-in-for-the-demiurge-license-a-model-account"],["accordionOpen","which-agent-clis-does-demiurge-work-with"],["accordionOpen","does-demiurge-see-my-code-prompts-or-api-keys"],["accordionOpen","which-macs-does-demiurge-run-on"],["accordionOpen","can-i-use-demiurge-in-english"],["accordionOpen","what-happens-to-my-agents-when-i-quit-demiurge"],["accordionOpen","does-demiurge-need-the-internet"],["accordionOpen","can-an-execution-agent-delete-files-outside-its-project"],["accordionOpen","is-demiurge-open-source"],["accordionOpen","is-demiurge-affiliated-with-anthropic-openai-or-google"]]
  source_hash: be69d5e647444db26ff915509d820175c32c4b0ad0adbfc5a7be2922bc98c3db
---

<AccordionGroup>
  <Accordion title="Demiurge 免費嗎？">
    Demiurge 在 early access 期間免費。之後的價格可能改變。模型費用由你在各家服務商的方案支付。
  </Accordion>
  <Accordion title="Demiurge 授權的 Google 登入是模型帳號嗎？">
    不是。用 Google 登入只會啟用你的 Demiurge 授權，不做別的事。每個代理 CLI 還是照舊用你自己的帳號登入，模型費用由你自己的訂閱支付。見[隱私與授權](/zh-TW/help/privacy-and-license)。
  </Accordion>
  <Accordion title="Demiurge 支援哪些代理 CLI？">
    [Claude Code](/zh-TW/clis/claude-code)、[Codex](/zh-TW/clis/codex)、[Antigravity](/zh-TW/clis/antigravity)、[Hermes](/zh-TW/clis/hermes) 和 [pi](/zh-TW/clis/pi)。你至少需要其中一個，已經安裝，並用你自己的帳號登入。
  </Accordion>
  <Accordion title="Demiurge 看得到我的程式碼、提示詞或 API 金鑰嗎？">
    看不到。Demiurge 不收你的對話、提示詞、程式碼、專案名稱、檔案名稱或檔案內容，也不經手你的模型帳號或金鑰。代理工作時，各家 CLI 會照各自服務商的條款，把提示詞和需要的檔案內容送到它自己的服務商。
  </Accordion>
  <Accordion title="Demiurge 可以在哪些 Mac 上跑？">
    一台 Apple 晶片（M1 以後）的 Mac，macOS 12 Monterey 以後。
  </Accordion>
  <Accordion title="Demiurge 可以用英文介面嗎？">
    可以。介面跟著 Mac 的語言（英文或繁體中文）。可以在「設定」裡改，Demiurge 重新啟動後生效。
  </Accordion>
  <Accordion title="結束 Demiurge 後，我的代理會怎樣？">
    你的代理可以在背景繼續跑，再打開 Demiurge 時會重新接上。在**設定 → 啟動與關閉**，**關閉 app 時**可以選**讓代理繼續在背景跑**（預設）或**一併停止所有代理**。**關閉 app 前先詢問**預設打開，所以 Demiurge 每次都會問，直到你把這個選項關掉。
  </Accordion>
  <Accordion title="Demiurge 需要網路嗎？">
    你要在瀏覽器裡登入一次，取得 Demiurge 授權。每個授權有效 30 天，Demiurge 連到授權伺服器時會自動續期。如果授權過期了，連上網路，再登入一次。
  </Accordion>
  <Accordion title="執行代理能刪掉專案以外的檔案嗎？">
    刪除守門預設開啟。它會擋下執行代理在工作資料夾以外的遞迴刪除，例如 `rm -rf`；工作資料夾是指它被派去的專案資料夾和它自己的資料夾。五種 CLI 都適用，Demiurge 關掉、代理在背景繼續跑時也有效。它不涵蓋用原生模式跑的執行代理，也擋不住每一種刻意的繞過方式。你可以在**設定 → 執行代理放權**裡更改。
  </Accordion>
  <Accordion title="Demiurge 是開源的嗎？">
    不是。Demiurge 的原始碼沒有公開，所以不收 pull request。你還是可以回報 bug、提出功能需求；見[意見回饋與資安](/zh-TW/help/feedback)。
  </Accordion>
  <Accordion title="Demiurge 和 Anthropic、OpenAI 或 Google 有隸屬關係嗎？">
    沒有。Claude Code、Codex、Antigravity、Hermes 和 pi 是各自擁有者的產品和商標。Google 登入只用來啟用你的 Demiurge 授權。
  </Accordion>
</AccordionGroup>
