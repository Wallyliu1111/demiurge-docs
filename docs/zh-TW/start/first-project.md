---
title: "你的第一個專案"
summary: "設定主代理、開新對話、挑專案的資料夾，再核准第一個流程。"
read_when:
  - 你已經裝好 Demiurge，想開始一個專案
  - 你想看從新對話到流程開始執行的每一步
x-i18n:
  source_path: start/first-project.md
  source_headings:
    - "## Set up your Main Agent"
    - "## Start a project"
    - "## Work in a separate worktree"
    - "## Trust the folder"
    - "## Several projects in one folder"
    - "## Next"
  source_component_anchors: [["stepOpen","start-a-new-chat"],["stepOpen","choose-a-brain-and-a-folder"],["stepOpen","approve-the-flow"],["stepOpen","watch-the-stages-run"],["stepOpen","answer-what-needs-you"]]
  source_hash: 62210b33617de44780ade9eb02d646a8435bfb29e11e6f07b7db4100599660fe
---

這一頁帶你走完一個專案，從第一次對話到流程開始執行。

## 設定你的主代理

如果你還沒有主代理，Demiurge 會先請你設定一個。主代理掌管這個 app：負責派工和招募代理。填好**名字**、選好**大腦**（見[大腦](/zh-TW/concepts/brains)），再按**建立主代理**。

## 開始一個專案

<Steps>
  <Step title="開新對話">
    按側欄最上面的**新對話**，或按 ⌘N。在 **今天要做什麼？** 底下，說說專案要做什麼。
  </Step>
  <Step title="選大腦和資料夾">
    在輸入框裡選大腦：CLI、模型和思考強度。再用**選資料夾**挑專案的資料夾。
  </Step>
  <Step title="核准流程">
    專案代理會提出流程：每一關由誰做、用哪個大腦、誰把工作交給誰。看過流程圖，再核准。

    ![核准流程：左邊是流程圖，右邊是核准卡](/images/usage-approve-flow.png)
  </Step>
  <Step title="看各關卡執行">
    app 照流程指定的代理和大腦執行每一關。這張圖裡，UI（Claude Code）已經做完，Test（Antigravity）和 Review（Codex）同時跑完，Deploy（pi）正在跑。

    ![執行中的流程：UI、Test、Review 做完，Deploy 正在跑](/images/usage-flow-running.png)
  </Step>
  <Step title="回答需要你的事">
    代理有問題要問、或需要你核准時，會出現在**需要你**。用 1～9 鍵選答案。

    ![需要你：代理問深色模式要用哪個主色](/images/usage-needs-you.png)
  </Step>
</Steps>

## 在獨立的 worktree 裡做

想讓你的資料夾保持原樣的話，選資料夾時勾選**在獨立的 worktree 裡做**。專案就會在自己的 worktree 裡執行。worktree 只能用在 git 儲存庫的最上層資料夾，而且這個儲存庫要已經有 commit。

## 信任資料夾

有些資料夾裡有代理會自己讀的檔案。在你同意之前，專案的頁面上會有橫幅請你同意。按**信任這個資料夾**：之後用這個資料夾的每個專案都算已經同意，代理啟動時跳出的資料夾信任畫面也由 app 回答。專案還沒被信任時，執行代理不會在裡面啟動。

## 一個資料夾放多個專案

一個資料夾可以放好幾個專案，專案也可以改名。側欄會依資料夾把專案分組。

## 下一步

<Columns>
  <Card title="流程與 Auto-Swarm" href="/zh-TW/concepts/flows" icon="workflow">
    流程怎麼核准、修改和執行。
  </Card>
  <Card title="需要你" href="/zh-TW/concepts/needs-you" icon="bell">
    提問和核准在哪裡等你，以及 Demiurge 怎麼通知你。
  </Card>
</Columns>
