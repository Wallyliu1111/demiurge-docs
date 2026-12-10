---
title: "Antigravity"
summary: "安裝 Antigravity、用你自己的帳號登入，並了解 Demiurge 怎麼跑它。"
read_when:
  - 你想讓代理在 Antigravity 上跑
  - Antigravity 代理停在信任畫面或確認畫面
x-i18n:
  source_path: clis/antigravity.md
  source_headings:
    - "## Install and sign in"
    - "## How Demiurge uses Antigravity"
  source_component_anchors: [["stepOpen","install-antigravity"],["stepOpen","sign-in-with-your-own-account"]]
  source_hash: e7beca9ae1702f51bbee0c815b27a3bb597baac9c0c4b2ae93bb1eb2032a0263
---

Demiurge 可以讓代理在 Antigravity（`agy` 指令）上跑。每種角色都能用：主代理、專案代理或執行代理。

## 安裝與登入

<Steps>
  <Step title="安裝 Antigravity">
    從 Antigravity 的[網站](https://antigravity.google)安裝。
  </Step>
  <Step title="用你自己的帳號登入">
    用你自己的帳號登入 Antigravity。模型費用由你在服務商的方案支付。這和用來取得 Demiurge 授權的 Google 登入是分開的；那個登入從來不是模型帳號。
  </Step>
</Steps>

## Demiurge 怎麼用 Antigravity

- **一次性關卡。** 流程的一關可以在 Antigravity 上用一次性執行來跑：開一個全新的對話，這一關做完就結束。見[流程與 Auto-Swarm](/zh-TW/concepts/flows)。
- **資料夾信任。** 如果 Antigravity 在你還沒信任的專案裡停在資料夾信任畫面，Demiurge 會通知你。到專案流程頁的最上面按**信任這個資料夾**。
- **工具確認畫面。** Antigravity 停下來問要不要呼叫某個工具時，Demiurge 會通知你一次，不會替你回答。請在代理的終端機裡選一個選項。如果是執行代理，則改由**設定 → 執行代理放權**裡的**CLI 守門想問人時**這個設定決定。
- **模型清單檢查。** Demiurge 啟動時，以及之後每 6 小時，會拿 Antigravity 的模型清單和它已知的清單比對。如果不一樣，主代理會重新查一次這些模型，用的是你自己的 CLI 額度。
