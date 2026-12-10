---
title: "pi"
summary: "安裝 pi、登入服務商，並了解 pi 在 Demiurge 裡能做和不能做的事。"
read_when:
  - 你想讓代理在 pi 上跑
  - Demiurge 顯示「找不到 pi」，或 pi 沒有列出任何模型
x-i18n:
  source_path: clis/pi.md
  source_headings:
    - "## Install and sign in"
    - "## How Demiurge uses pi"
    - "## Limits"
  source_component_anchors: [["stepOpen","install-pi"],["stepOpen","sign-in-to-a-provider"]]
  source_hash: 3d3fc4f23c0655e271e697bd8816d366e970e05eb67e17c67c8a229f8e82fede
---

Demiurge 可以讓代理在 pi（`pi` 指令）上跑。新增代理、替代理換大腦，或替流程裡的角色挑大腦時，都可以選 pi。

## 安裝與登入

<Steps>
  <Step title="安裝 pi">
    照 [pi coding agent 的儲存庫](https://github.com/earendil-works/pi/tree/main/packages/coding-agent)裡的說明安裝。如果 Demiurge 找不到它，會顯示**找不到 pi**。
  </Step>
  <Step title="登入服務商">
    在終端機跑 `pi auth login <provider>`，照畫面登入。模型費用由你在服務商的方案支付。**設定 → 帳號**會顯示要用的指令。pi 的預設資料夾是 `~/.pi/agent`。
  </Step>
</Steps>

## Demiurge 怎麼用 pi

- **模型。** 模型選單顯示的是 pi 自己提供的清單。只會出現你登入過的服務商。如果 pi 沒有列出任何模型，這個帳號可能還沒登入任何服務商。
- **思考強度。** pi 接受 off、minimal、low、medium、high、xhigh 和 max。
- **用量。** 你看得到 pi 的 token 用量。你看不到服務商的額度。
- **狀態。** Demiurge 內建自己的 pi 擴充套件，會回報 pi 什麼時候忙碌、什麼時候閒置，以及什麼時候出錯。
- **Steer。** 給 pi 的 Steer 會打進它的終端機。pi 工作中時，會在目前這一步做完後收下訊息。pi 閒置時，訊息會等到下一回合。

## 限制

<Warning>
pi 沒有權限系統，所以只能完全放手跑。只有 Demiurge 的刪除守門保護你。刪除守門預設開啟，會擋下執行代理在它的工作資料夾以外的遞迴刪除。
</Warning>

- pi 不能暫停工具。
- pi 沒有原生模式。它一律在終端機裡跑。
- pi 不能跑流程的一次性關卡。
- 能力等級**讀**給 pi 的是唯讀工具。pi 下次啟動時生效。
