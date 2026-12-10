---
title: "大腦"
summary: "大腦是代理用的 CLI、模型和思考強度。大腦怎麼選，以及怎麼換大腦。"
read_when:
  - 你在替代理選 CLI、模型和思考強度
  - 你想把代理換到另一家 CLI 或另一個模型
x-i18n:
  source_path: concepts/brains.md
  source_headings:
    - "## CLIs"
    - "## Models and effort levels"
    - "## How agents choose brains"
    - "## Swap a brain"
  source_hash: 155b153939ead39f83430a4ede726600ad938405c017d668f345ae510967a583
---

代理的大腦，就是它用的 CLI、模型和思考強度。開新對話、加代理、換大腦，或在流程裡設定角色時，你都會選大腦。

## CLI

Demiurge 支援 [Claude Code](/zh-TW/clis/claude-code)、[Codex](/zh-TW/clis/codex)、[Antigravity](/zh-TW/clis/antigravity)、[Hermes](/zh-TW/clis/hermes) 和 [pi](/zh-TW/clis/pi)。每家 CLI 都用你自己的帳號執行。

## 模型和思考強度

每個大腦都要有思考強度。可以選的強度依 CLI 而定：

| CLI | 思考強度 |
|---|---|
| Claude Code、Antigravity | low、medium、high、xhigh、max |
| Codex | 依模型而定（通常是 minimal 到 xhigh） |
| pi | off、minimal、low、medium、high、xhigh、max |
| Hermes | none、minimal、low、medium、high、xhigh、max、ultra |

在大腦選單裡，**重新讀取模型清單**會再讀一次模型清單。清單裡沒有的模型，選**自訂…**，再填入**模型名稱**。

Demiurge 啟動時和之後每 6 小時，會把 Codex 和 Antigravity 的模型清單跟它已知的清單比對。不一樣的話，主代理會重新查這些模型，用的是你自己的 CLI 額度。

## 代理怎麼選大腦

主代理或專案代理選大腦之前，會先讀 Demiurge 內建的委派知識（怎麼選 CLI、模型和思考強度），並查看這台 Mac 上有哪些 CLI、模型和思考強度。

專案代理可以在同一個流程裡混用不同的 CLI。負責審查的關卡，會用和被審關卡不同的 CLI 或模型。

## 換大腦

打開代理選單，選**換大腦…**。代理在跑的話，會先請它寫交接，最多等 3 分鐘。新大腦在另一家 CLI 上時，代理會開新對話，從交接接著做。

代理也可以申請換大腦。要等你在[需要你](/zh-TW/concepts/needs-you)核准後才會換。

流程裡的代理，換大腦可以等到這一輪結束；這一輪一結束，代理就換。換失敗的話，代理下次重新啟動時會再試。流程面板會顯示換大腦在等哪一個流程的這一輪。
