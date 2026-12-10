---
title: "疑難排解"
summary: "登入問題、代理沒有啟動，以及代理停在某個畫面等著時的解決方法。"
read_when:
  - Demiurge 授權的登入一直沒有完成
  - 代理沒有啟動，或看起來卡住了
  - Demiurge 顯示你不認得的錯誤
x-i18n:
  source_path: help/troubleshooting.md
  source_headings:
    - "## Signing in"
    - "## Nothing happens before you sign in"
    - "## Execution Agents do not start in a new project"
    - "## An agent is waiting on a screen in its terminal"
    - "## A Claude Code agent stopped on an API error"
    - "## A Claude Code agent stays busy after Esc"
    - "## \"pi not found\" or pi lists no models"
    - "## A Hermes agent shows a sign-in card"
    - "## The interface language did not change"
    - "## macOS warns when you open Demiurge"
    - "## Still stuck?"
  source_hash: 5b4e9ffb857024e91943dd1994999a4093aec380bc9a8d4ca3d8519a1215c686
---

## 登入

用 Google 登入是為了啟用你的 Demiurge 授權，它不是模型帳號。登入要在瀏覽器裡完成。如果失敗，Demiurge 會回到登入頁、顯示原因，並提供**再試一次**。

| 訊息 | 怎麼做 |
| --- | --- |
| 5 分鐘內沒有完成登入。 | 按**再試一次**，再到瀏覽器完成登入。 |
| 登入已取消。 | 按**再試一次**。 |
| Google 登入沒有成功。 | 按**再試一次**，重新登入取得你的授權。 |
| 打不開瀏覽器。 | 檢查你的預設瀏覽器，再按**再試一次**。 |
| 連不上授權伺服器，請確認網路後再試。 | 檢查你的網路連線，再按**再試一次**。 |
| 授權伺服器拒絕了這個帳號。 | [聯絡我們](/zh-TW/help/feedback)，並附上你登入授權時用的 email。 |
| 授權已過期，請連上網路後重新登入。 | 連上網路，再重新登入。Demiurge 連到授權伺服器時，授權會自動續期。 |

## 登入前什麼都不會發生

沒有授權時，Demiurge 不會啟動代理，也不會替它們做任何事。登入後，同一個視窗就能直接用，不需要重新啟動。

在你登入之前，上一次留在背景跑的終端機代理會繼續跑，但 Demiurge 不會替它們做任何事。

## 執行代理在新專案裡沒有啟動

在你信任專案的資料夾之前，Demiurge 不會啟動執行代理。到專案流程頁的最上面按**信任這個資料夾**。用同一個資料夾的專案都算已信任。

## 代理在終端機裡停在某個畫面等著

Demiurge 會替你的代理回答一些 CLI 畫面，例如它認得的資料夾信任畫面。遇到認不得的畫面，它不會回答，而是發 macOS 通知給你。

如果代理在 Demiurge 認不得的畫面上停了一段時間，Demiurge 會提醒你：**終端機可能在等你回應，請開終端機確認**。按**開終端機看**，在代理的終端機裡回答。

## Claude Code 代理因 API 錯誤停下來

Demiurge 會在 30 秒、2 分鐘、5 分鐘後重試。三次重試都失敗，才會通知你。這需要 v0.1.18 以後的版本。

## 按 Esc 後 Claude Code 代理一直顯示忙碌

從 v0.1.18 起，你按 Esc 後 2 秒，Demiurge 會檢查畫面，一旦那一回合已經停下，就把代理標成閒置。如果你用的是舊版，請[更新 Demiurge](/zh-TW/start/updating)。

## 「找不到 pi」或 pi 沒有列出任何模型

- **找不到 pi**：安裝 pi。見 [pi](/zh-TW/clis/pi)。
- **pi 沒有列出任何模型**：這個帳號可能還沒登入任何服務商。在終端機跑 `pi auth login <provider>`。

## Hermes 代理顯示登入卡

這個代理的 Hermes 分身沒有登入它的服務商。在終端機跑 `hermes auth add <provider>`，照畫面登入。Demiurge 的 Hermes 分身共用你自己的 Hermes 登入。見 [Hermes](/zh-TW/clis/hermes)。

## 介面語言沒有改變

新的介面語言要在 Demiurge 重新啟動後才生效。結束 Demiurge，再重新打開。

## 打開 Demiurge 時 macOS 跳出警告

從 v0.1.18 起的版本都經過 Apple 公證，所以第一次打開時不需要「強制打開」這一步。如果看到警告，請確認你是從 [GitHub Releases](https://github.com/Wallyliu1111/Demiurge/releases/latest) 下載 Demiurge。要核對下載的檔案，拿它和同一頁的 `.sha256` 檔比對：

```sh
shasum -a 256 ~/Downloads/Demiurge-*-mac-arm64.dmg
```

## 還是沒解決？

到 GitHub 回報，或到 Discord 發問。見[意見回饋與資安](/zh-TW/help/feedback)。
