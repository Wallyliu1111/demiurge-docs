---
title: "Claude Code"
summary: "安裝 Claude Code、用你自己的帳號登入，並了解 Demiurge 怎麼跑它。"
read_when:
  - 你想讓代理在 Claude Code 上跑
  - Claude Code 代理停在某個畫面，你想知道 Demiurge 會怎麼做
x-i18n:
  source_path: clis/claude-code.md
  source_headings:
    - "## Install and sign in"
    - "## How Demiurge uses Claude Code"
    - "## Execution Agent permissions"
    - "## Recent changes"
  source_component_anchors: [["stepOpen","install-claude-code"],["stepOpen","sign-in-with-your-own-account"]]
  source_hash: b152d8efca68d027f9ed740b819021a79f8c6d14f649b48ba6eeec8b0af8eca4
---

Demiurge 可以讓代理在 Claude Code（`claude` 指令）上跑。每種角色都能用：主代理、專案代理或執行代理。

## 安裝與登入

<Steps>
  <Step title="安裝 Claude Code">
    照 [Claude Code 文件](https://docs.anthropic.com/en/docs/claude-code)安裝。
  </Step>
  <Step title="用你自己的帳號登入">
    用你自己的帳號登入 Claude Code。模型費用由你在服務商的方案支付。Demiurge 不經手你的模型帳號或金鑰。
  </Step>
</Steps>

## Demiurge 怎麼用 Claude Code

- **一次性關卡。** 流程的一關可以在 Claude Code 上用一次性執行來跑：開一個全新的對話，這一關做完就結束。見[流程與 Auto-Swarm](/zh-TW/concepts/flows)。
- **對話畫面。** Demiurge 會讀取 Claude Code 寫下的對話，顯示成對話頁。想改看終端機，在代理的選單選**以終端機顯示**，或在設定裡關掉**終端機代理使用對話畫面**。
- **專案代理的原生模式。** 用 Claude Code 的專案代理可以用原生模式跑，不需要終端機。它的回覆會邊寫邊出現。新的專案代理一開始是終端機模式。原生模式的專案代理沒有用量資料，所以 token 和費用上限不會讓它停下來。
- **資料夾信任畫面。** Claude Code 問要不要信任某個資料夾時，Demiurge 只替它本來就會回答的資料夾回答，例如專案資料夾和代理自己的資料夾。如果資料夾宣告了 hooks，Demiurge 還是會回答，並發 macOS 通知把警告文字傳給你。如果 Demiurge 認不出某個信任畫面，它就不回答，改成通知你。從 v0.1.19 起，Claude Code 問要不要連同整個 git 儲存庫一起信任某個資料夾時，只有在 Demiurge 也會替那個儲存庫的資料夾回答時，它才回答 Yes；否則它會通知你，什麼都不按。
- **長對話。** 在**設定 → 對話長度**，你可以替每種角色設定長度。在**長對話處理**底下，你可以選到了上限時，要讓 Claude Code 壓縮對話（預設），還是開一個新對話。這些設定只對 Claude Code 有效。

## 執行代理放權

在**設定 → 執行代理放權**，你可以替每個 CLI 選一種權限模式：

- **自主**：CLI 自己的守門會擋危險動作。
- **完全放手**：CLI 什麼都不問，只靠 app 的刪除守門保護你。

Claude Code 要用**完全放手**，需要這個代理的專案代理代替你同意。在那之前，代理照**自主**跑。Claude Code 在自主模式下提問時，Demiurge 一定會停下來通知你，讓它的守門保持有效。

## 最近的改動

這些是 [v0.1.18](/zh-TW/releases/v0.1.18) 加入的：

- 你按 Esc 停掉 Claude Code 的一回合，或離開它的某個選單之後，代理不會再一直標成忙碌。
- Claude Code 顯示它兩個 auto 模式設定畫面中的任何一個時，如果是執行代理，Demiurge 會替它關掉；如果是主代理和專案代理，則改成通知你。
- Claude Code 因 API 錯誤停下來時，Demiurge 會在 30 秒、2 分鐘、5 分鐘後重試。三次重試都失敗，才會通知你。
