---
title: "需要你"
summary: "提問、核准、流程決定和卡住的代理在哪裡等你，以及 Demiurge 怎麼通知你。"
read_when:
  - 有代理在等你
  - 你想改 Demiurge 通知你的方式
x-i18n:
  source_path: concepts/needs-you.md
  source_headings:
    - "## Where to find it"
    - "## Notifications"
    - "## CLI screens Demiurge handles for you"
  source_hash: 9b3fc9fcbccceaa5572fcbe6042a391df9845259abe5a723c35f1e7da7ace75c
---

提問、核准、等你決定的流程和卡住的代理，都集中在一個地方，依原因分組。每張卡只通知你一次。

![需要你：代理問深色模式要用哪個主色](/images/usage-needs-you.png)

## 在哪裡找

標題列會顯示**需要你**和等待中的項目數。按一下，會在右側窗格打開**審批與提問**，停在第一個等待中的項目。

項目依這個順序分組：

| 分組 | 在這裡等的是什麼 |
|---|---|
| 要你回答 | 代理問了你一個問題。 |
| 要你核准 | 有一張卡要你回答是或否，例如流程提案或換大腦。 |
| 流程等你決定 | 有一關在等你審，或有一輪暫停了。 |
| 登入失效 | 某家 CLI 說它已經登出。 |
| 額度用完 | 某家 CLI 說它的額度用完了。 |
| 卡住或出錯 | 代理停在它自己的確認畫面上，或出了錯。 |

審批卡或提問卡在焦點上時，按 1～9 選一個選項。

## 通知

Demiurge 用螢幕右上角的 macOS 通知提醒你。在**設定 → 通知**選你要收到哪些：

- **需要你時通知**
- **出錯時通知**
- **回合結束時通知**

**手機推播（ntfy）** 預設關閉。打開後，有卡片等你審時，會推一則通知到你的手機，寫有幾張卡在等，以及申請卡的編號。不送卡片內容、專案名稱、代理名稱。通知會經過 ntfy 伺服器（預設 ntfy.sh，是外部服務）。

## Demiurge 替你處理的 CLI 畫面

代理 CLI 有時會停在某個畫面上等。Demiurge 會讀這些畫面，免得代理在你不知道的情況下一直等：

- **資料夾信任（Claude Code）：** Demiurge 只替它本來就會回答的資料夾回答。資料夾有宣告 hooks 的話，Demiurge 仍會回答，並在通知裡把警告文字給你看。認不出來的信任畫面，它不回答，改成通知你。見[信任資料夾](/zh-TW/start/first-project#trust-the-folder)。
- **auto 模式設定畫面（Claude Code 2.1.340）：** Demiurge 會替執行代理關掉這些畫面。主代理和專案代理的話，改成通知你。
- **Claude API 錯誤：** Claude Code 因 API 錯誤停下時，Demiurge 會在 30 秒、2 分鐘和 5 分鐘後重試。三次重試都失敗，才會通知你。
- **執行代理的確認：** 照[執行代理放權](/zh-TW/concepts/agents#execution-agent-permissions)裡的 **CLI 守門想問人時**處理。
