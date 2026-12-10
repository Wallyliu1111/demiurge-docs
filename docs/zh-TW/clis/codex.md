---
title: "Codex"
summary: "安裝 Codex CLI、用你自己的帳號登入，並把代理交給 Codex App。"
read_when:
  - 你想讓代理在 Codex 上跑
  - 你想在 Codex App 接著跑某個 Codex 代理
x-i18n:
  source_path: clis/codex.md
  source_headings:
    - "## Install and sign in"
    - "## How Demiurge uses Codex"
    - "## Hand an agent to the Codex App"
  source_component_anchors: [["stepOpen","install-the-codex-cli"],["stepOpen","sign-in-with-your-own-account"],["stepOpen","hand-it-over"],["stepOpen","open-it-in-the-codex-app"],["stepOpen","take-it-back-when-you-want"]]
  source_hash: 03e57aed1b401e0c9989711d6d0a005630d77f87fca42920f36463abe230fe42
---

Demiurge 可以讓代理在 Codex CLI（`codex` 指令）上跑。每種角色都能用：主代理、專案代理或執行代理。

## 安裝與登入

<Steps>
  <Step title="安裝 Codex CLI">
    照 [Codex CLI 的儲存庫](https://github.com/openai/codex)裡的說明安裝。
  </Step>
  <Step title="用你自己的帳號登入">
    用你自己的帳號登入 Codex。模型費用由你在服務商的方案支付。Demiurge 不經手你的模型帳號或金鑰。
  </Step>
</Steps>

## Demiurge 怎麼用 Codex

- **一次性關卡。** 流程的一關可以在 Codex 上用一次性執行來跑：開一個全新的對話，這一關做完就結束。見[流程與 Auto-Swarm](/zh-TW/concepts/flows)。
- **對話畫面。** Demiurge 會讀取 Codex 寫下的對話，顯示成對話頁。想改看終端機，在代理的選單選**以終端機顯示**，或在設定裡關掉**終端機代理使用對話畫面**。
- **少一些啟動畫面。** 用 Codex 的執行代理會跳過 Codex 的信任畫面和更新畫面。
- **模型清單檢查。** Demiurge 啟動時，以及之後每 6 小時，會拿 Codex 的模型清單和它已知的清單比對。如果不一樣，主代理會重新查一次這些模型，用的是你自己的 CLI 額度。

## 把代理交給 Codex App

你可以把 Codex 代理從它的終端機移到 Codex App，在那裡接著做。你的 Mac 上要有 Codex App。

<Steps>
  <Step title="交出去">
    在代理的選單選**交給 Codex App**。在終端機裡跑、而且已經有對話的 Codex 代理，選單會出現這一項。
  </Step>
  <Step title="在 Codex App 打開">
    代理的狀態會變成**在 Codex App**。在它的頁面按**在 Codex App 打開**。Codex App 第一次開這個資料夾時，會問要不要信任它。信任之後如果沒有切到新對話，再按一次**在 Codex App 打開**。
  </Step>
  <Step title="想收回時就收回">
    按**收回到終端**，代理就會再回到 Demiurge 的終端機裡跑。
  </Step>
</Steps>

<Note>
Codex App 負責某個代理時，Demiurge 不會叫醒它，也不會重新啟動它。能力等級**讀**在那裡不會生效；代理回到終端機後，才會再生效。
</Note>
