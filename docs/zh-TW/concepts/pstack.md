---
title: "開發類專案的 pstack"
summary: "要交出程式的專案，專案代理照 pstack 的 playbook 排流程，程式上線前由另一家的 CLI 審查。"
read_when:
  - 你的專案要交出程式
  - 你想知道開發流程有哪些關卡
x-i18n:
  source_path: concepts/pstack.md
  source_headings:
    - "## The default coding flow"
    - "## One playbook per round"
    - "## Who decides what"
    - "## Auto-Swarm and pstack"
  source_component_anchors: [["stepOpen","spec"],["stepOpen","spec-review"],["stepOpen","build"],["stepOpen","code-review"],["stepOpen","ship"]]
  source_hash: 05a58e16ef68c8abe99d9295c40bd184e998de7541d2bbb8098d6e84ffcd7cdd
---

**pstack 自動化的最佳實踐。** 要交出程式的專案，專案代理照 [pstack](https://github.com/cursor/plugins/tree/main/pstack) 的 playbook（功能、修 bug、重構、效能）排流程，程式上線前由另一家的 CLI 審查。

[pstack](https://github.com/cursor/plugins/tree/main/pstack) 由 Lauren Tan 製作（MIT 授權），在 Demiurge 裡內建為技能。Demiurge 和 pstack 的作者、Cursor 沒有隸屬關係。

## 預設的開發流程

要交出程式的專案，專案代理預設會排這些關卡：

<Steps>
  <Step title="規格">
    這次工作的規格。
  </Step>
  <Step title="規格把關">
    審查規格。
  </Step>
  <Step title="開發">
    由一個關卡從頭到尾做出這次的改動。它先學 pstack，照這一輪指定的 playbook 做，自己派子代理，一路做到開 pull request。
  </Step>
  <Step title="程式把關">
    一個和開發關用不同 CLI 的關卡，用 pstack 的 interrogate 審查這次的改動，只留下拿得出證據的問題。
  </Step>
  <Step title="上線">
    一個關卡照 pstack 的 Shipping playbook 合併這次的改動。部署前，它會先問你。
  </Step>
</Steps>

互相依賴的程式交給同一個開發關。只有互不相依的成果，例如兩個獨立的服務，專案代理才會把工作拆成平行的開發關。

## 每一輪一本 playbook

每一輪都會寫明它用 pstack 的哪一本 playbook：

| 工作 | Playbook |
|---|---|
| 查出某件事的原因 | investigation |
| 修 bug | bug-fix |
| 加新功能 | feature |
| 重構程式 | refactoring |
| 讓它更快 | perf-issue |

專案代理拿不準時，就用 feature。

## 誰決定什麼

- 開發關的大腦依 Demiurge 的委派知識選。開發關自己替它的子代理選模型。
- 開發上的取捨由代理決定，並寫在它們的報告裡。
- 只有關於流程的問題，以及該停下來等你的步驟（例如部署或刪除資料），才會問你。它們會出現在[需要你](/zh-TW/concepts/needs-you)。

## Auto-Swarm 和 pstack

Auto-Swarm 是 Demiurge 自己的功能，不是 pstack 的 `swarm` 技能。見[流程與 Auto-Swarm](/zh-TW/concepts/flows)。
