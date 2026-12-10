---
title: "總覽"
summary: "Demiurge 是 Mac 上的 app，把你 Mac 上的程式代理 CLI 組成一個團隊。"
read_when:
  - 你剛開始接觸 Demiurge
  - 你想在安裝前先知道 Demiurge 能做什麼
x-i18n:
  source_path: index.md
  source_headings:
    - "# Demiurge"
    - "## What is Demiurge?"
    - "## What you need"
  source_hash: 54287e09b089d93da2a66b40a9e0191daeba3eb29797e47ae0f98ac11e36200e
---

# Demiurge

**不同的 AI，同一個專案，同一個團隊。**<br />
pstack 自動化的最佳實踐。

![Demiurge 總覽：六個代理用五種 CLI：Claude Code、Codex、Antigravity、Hermes 和 pi](/images/screenshot.png)

<Columns>
  <Card title="安裝" href="/zh-TW/start/install" icon="download">
    下載 Mac 版 Demiurge，並啟用免費的 early access 授權。
  </Card>
  <Card title="你的第一個專案" href="/zh-TW/start/first-project" icon="folder-open">
    說說專案要做什麼，挑好資料夾，再核准第一個流程。
  </Card>
  <Card title="流程與 Auto-Swarm" href="/zh-TW/concepts/flows" icon="workflow">
    專案代理把工作排成流程；app 一關一關執行。
  </Card>
  <Card title="代理 CLI" href="/zh-TW/clis/claude-code" icon="terminal">
    Claude Code、Codex、Antigravity、Hermes 和 pi，各自用你自己的帳號登入。
  </Card>
</Columns>

## Demiurge 是什麼？

Demiurge 是 Mac 上的 app，把你 Mac 上的程式代理 CLI 組成一個團隊。你說專案要做什麼；專案代理把工作排成流程；app 把工作一關一關往下推。只有需要你的時候，才會找你。

- **一個團隊，多種 AI。** 一個主代理、每個專案一個專案代理，再加上執行代理。每個代理有自己的大腦（CLI、模型和思考強度）、自己的工作資料夾和自己的記憶。見[代理與角色](/zh-TW/concepts/agents)和[大腦](/zh-TW/concepts/brains)。
- **Auto-Swarm。** 專案代理把工作拆成流程，每一關委派給一個代理，各用自己的 CLI、模型和思考強度。你核准流程後，app 執行每一關；互不相依的關卡會同時跑。見[流程與 Auto-Swarm](/zh-TW/concepts/flows)。
- **pstack 自動化。** 要交出程式的專案，專案代理照 pstack 的 playbook（功能、修 bug、重構、效能）排流程，程式上線前由另一家的 CLI 審查。見[開發類專案的 pstack](/zh-TW/concepts/pstack)。
- **需要你。** 提問、核准、等你決定的流程和卡住的代理，都集中在一個地方，依原因分組。每張卡只通知你一次。見[需要你](/zh-TW/concepts/needs-you)。
- **看得到每個代理在做什麼。** 每個代理都有自己的終端機或對話頁。
- **持續工作。** 關掉 Demiurge 後，代理可以在背景繼續跑；再打開時會重新接上。

## 你需要什麼

- 一台 Apple 晶片（M1 以後）的 Mac，macOS 12 Monterey 以後。
- 一個 Google 帳號，用來啟用免費的 Demiurge early access 授權。
- 至少一個支援的[代理 CLI](/zh-TW/clis/claude-code)，已經安裝，並用你自己的帳號登入。模型費用由你在各家服務商的方案支付；Demiurge 不經手你的模型帳號或金鑰。

Demiurge 目前是 early access：功能和畫面還會隨版本調整。見[版本說明](/zh-TW/releases/v0.1.18)。
