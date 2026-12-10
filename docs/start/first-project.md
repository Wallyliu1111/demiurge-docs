---
title: "Your first project"
summary: "Set up your Main Agent, start a new chat, pick the project's folder and approve the first flow."
read_when:
  - You have installed Demiurge and want to start a project
  - You want to see the steps from a new chat to a running flow
---

This page walks through one project, from the first chat to a running flow.

## Set up your Main Agent

If you do not have a Main Agent yet, Demiurge asks you to set one up first. The Main Agent runs the app: it hands out work and recruits agents. Give it a **Name** and a **Brain** (see [Brains](/concepts/brains)), then click **Create Main Agent**.

## Start a project

<Steps>
  <Step title="Start a new chat">
    Click **New chat** at the top of the sidebar, or press ⌘N. Under **What are we working on today?**, describe what the project needs.
  </Step>
  <Step title="Choose a brain and a folder">
    In the input box, choose the brain: the CLI, model and effort level. Then use **Choose folder** to pick the project's folder.
  </Step>
  <Step title="Approve the flow">
    The Project Agent proposes a flow: who does each stage, with which brain, and who hands work to whom. Check the flow chart, then approve it.

    ![Approving a flow: the flow chart on the left, the approval card on the right](/images/usage-approve-flow.png)
  </Step>
  <Step title="Watch the stages run">
    The app runs each stage with the agent and brain the flow names. Here, UI (Claude Code) is done, Test (Antigravity) and Review (Codex) ran side by side, and Deploy (pi) is running.

    ![A running flow: UI, Test and Review are done; Deploy is running](/images/usage-flow-running.png)
  </Step>
  <Step title="Answer what needs you">
    When an agent has a question or needs your approval, it shows up under **Needs you**. Pick an answer with the 1–9 keys.

    ![Needs you: an agent asks which main color to use for dark mode](/images/usage-needs-you.png)
  </Step>
</Steps>

## Work in a separate worktree

To leave your folder untouched, tick **Work in a separate worktree** when you choose the folder. The project then runs in its own worktree. A worktree only works at the top-level folder of a git repository that already has a commit.

## Trust the folder

Some folders have files that agents read by themselves. Until you agree to them, a banner on the project's pages asks you to. Click **Trust this folder**: every project that uses this folder then counts as agreed, and the app answers the folder trust screen when an agent starts. Execution Agents do not start in a project that is not trusted yet.

## Several projects in one folder

A folder can hold several projects, and you can rename a project. The sidebar groups projects by folder.

## Next

<Columns>
  <Card title="Flows and Auto-Swarm" href="/concepts/flows" icon="workflow">
    How flows are approved, edited and run.
  </Card>
  <Card title="Needs you" href="/concepts/needs-you" icon="bell">
    Where questions and approvals wait, and how Demiurge notifies you.
  </Card>
</Columns>
