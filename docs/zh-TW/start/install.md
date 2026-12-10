---
title: "安裝"
summary: "從 GitHub Releases 下載 Demiurge，移到「應用程式」，再啟用免費的 early access 授權。"
read_when:
  - 你第一次安裝 Demiurge
  - 你想確認你的 Mac 需要什麼
x-i18n:
  source_path: start/install.md
  source_headings:
    - "## Before you start"
    - "## Install Demiurge"
    - "## Language"
    - "## Next"
  source_component_anchors: [["stepOpen","download-the-disk-image"],["stepOpen","move-demiurge-to-applications"],["stepOpen","activate-your-license"],["stepOpen","sign-in-to-your-agent-clis"]]
  source_hash: 8517cd37761e0c31acd0ac56da9b2197f661f8a31e6cb07845c8d3c288cab279
---

Demiurge 是 Mac 上的 app。從專案的 GitHub Releases 頁面下載。

## 開始之前

- 一台 Apple 晶片（M1 以後）的 Mac，macOS 12 Monterey 以後。
- 一個 Google 帳號，用來啟用免費的 Demiurge early access 授權。
- 至少一個下面的代理 CLI，已經安裝，並用你自己的帳號登入：
  - [Claude Code](/zh-TW/clis/claude-code)（`claude`）
  - [Codex](/zh-TW/clis/codex)（`codex`）
  - [Antigravity](/zh-TW/clis/antigravity)（`agy`）
  - [Hermes](/zh-TW/clis/hermes)（`hermes`）
  - [pi](/zh-TW/clis/pi)（`pi`）

模型費用由你在各家服務商的方案支付；Demiurge 不經手你的模型帳號或金鑰。

## 安裝 Demiurge

<Steps>
  <Step title="下載磁碟映像檔">
    從 [Releases](https://github.com/Wallyliu1111/Demiurge/releases/latest) 下載 `Demiurge-<version>-mac-arm64.dmg`。同一頁有 `.sha256` 檔，可以核對下載的檔案：

    ```sh
    shasum -a 256 ~/Downloads/Demiurge-*-mac-arm64.dmg
    ```

    印出來的雜湊值應該和 `.sha256` 檔裡的一樣。
  </Step>
  <Step title="把 Demiurge 移到「應用程式」">
    打開磁碟映像檔，把 Demiurge 拖到「應用程式」。
  </Step>
  <Step title="啟用授權">
    第一次打開 Demiurge 時，按**用 Google 登入**啟用免費的 early access 授權，再到瀏覽器完成登入。接著 Demiurge 會問要不要**與開發者分享使用資料**，按**繼續**。見[登入與授權](/zh-TW/start/sign-in)。
  </Step>
  <Step title="登入代理 CLI">
    還沒登入代理 CLI 的話，用你自己的帳號登入。
  </Step>
</Steps>

Demiurge 經過 Apple 公證，所以第一次打開時不需要「強制打開」這一步。

## 語言

介面跟著 Mac 的語言（英文或繁體中文）。可以在「設定」裡改，Demiurge 重新啟動後生效。

## 下一步

<Columns>
  <Card title="登入與授權" href="/zh-TW/start/sign-in" icon="key-round">
    登入頁會做什麼，以及授權會送出什麼。
  </Card>
  <Card title="你的第一個專案" href="/zh-TW/start/first-project" icon="folder-open">
    設定你的主代理，開始一個專案。
  </Card>
</Columns>
