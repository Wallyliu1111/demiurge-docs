---
title: "Hermes"
summary: "安裝 Hermes、用你自己的帳號登入，並了解 Demiurge 怎麼使用 Hermes 分身。"
read_when:
  - 你想讓代理在 Hermes 上跑
  - Hermes 代理顯示登入卡
x-i18n:
  source_path: clis/hermes.md
  source_headings:
    - "## Install and sign in"
    - "## How Demiurge uses Hermes"
    - "## Limits"
  source_component_anchors: [["stepOpen","install-hermes"],["stepOpen","sign-in-with-your-own-account"]]
  source_hash: d87d7b3625fedd39ea07ecfaa056c16fe5a705dc22abaf5501fbb2e8c75addac
---

Demiurge 可以讓代理在 Hermes（`hermes` 指令）上跑。新增代理、替代理換大腦，或替流程裡的角色挑大腦時，都可以選 Hermes。

## 安裝與登入

<Steps>
  <Step title="安裝 Hermes">
    照 [Hermes 的儲存庫](https://github.com/NousResearch/hermes-agent)裡的說明安裝。
  </Step>
  <Step title="用你自己的帳號登入">
    在終端機跑 `hermes auth add <provider>`，照畫面登入。模型費用由你在服務商的方案支付。
  </Step>
</Steps>

## Demiurge 怎麼用 Hermes

- **一個代理一個分身。** Demiurge 會在 `~/.hermes/profiles` 裡，替每個 Hermes 代理建立一個 Hermes 分身（profile）。分身的名稱以 `wb-` 開頭，用的是你自己的 Hermes 登入。Demiurge 只寫入它自己建立的 `wb-` 分身，不會切換你的預設分身。
- **模型。** Hermes 不提供模型清單。請用 `provider/model` 的格式輸入模型，例如 `deepseek/deepseek-v4-pro`。
- **思考強度。** Hermes 接受 none、minimal、low、medium、high、xhigh、max 和 ultra。
- **新對話。** 改模型或思考強度，或把代理從別的 CLI 換回 Hermes，都會開始一個新對話。
- **用量。** 你可以看到每個 Hermes 代理的 token 用量。
- **登入卡。** 如果代理的分身沒有登入它的服務商，代理會顯示一張登入卡。在終端機跑 `hermes auth add <provider>` 就能解決。

<Warning>
永久移除 Hermes 代理時，Demiurge 也會用 `hermes profile delete` 刪掉它的 Hermes 分身，包括它的對話和記憶。這無法復原。移除之前，確認視窗會先告訴你這一點。
</Warning>

## 限制

- Hermes 不能跑流程的一次性關卡。
- Hermes 沒有原生模式。它一律在終端機裡跑。
- 給 Hermes 代理的 Steer，會等到它的下一回合開始。
