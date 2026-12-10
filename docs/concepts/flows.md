---
title: "Flows and Auto-Swarm"
summary: "How a Project Agent plans the work as a flow, how you approve and edit it, and how Demiurge runs each stage."
read_when:
  - The Project Agent sent you a flow to approve
  - You want to change a flow
  - You want to know how stages run side by side
---

A flow is a project's order of work: which stages there are, who does each, who gets the work next, and when it goes back. A round is one run through the flow from start to end.

## Auto-Swarm

The Project Agent breaks the work into a flow and delegates each stage to an agent with its own CLI, model and effort level. After you approve the flow, the app runs each stage, and stages that do not depend on each other run side by side.

The app, not the agents, moves the work from stage to stage. Auto-Swarm is Demiurge's own feature, not pstack's `swarm` skill.

## Approve a flow

The Project Agent sends you its flow as a card. The app recruits agents for the flow's roles only when you approve it.

On the flow chart, each stage shows its brain, **What it does:** and **Hands over:** (or **Hands to** the next stage). Check the chart and edit it if you want, then decide:

- **Approve**: the app recruits the flow's roles, and rounds can start.
- **Send back to Project Agent**: the Project Agent receives your reason.

A note for the Project Agent is optional when you approve and required when you send the flow back.

![Approving a flow: the flow chart on the left, the approval card on the right](/images/usage-approve-flow.png)

## Edit a flow

You can edit the flow chart directly, or edit the Project Agent's proposal before you approve it.

- Both editors have undo and redo: the buttons, or ⌘Z and ⇧⌘Z, up to 100 steps.
- **Restore this version** opens an older version for editing. It is saved as a new version only when you apply it.
- After you edit the Project Agent's proposal, **Approve** becomes **Send update to Project Agent**: the proposal goes back to the Project Agent, which proposes again.

## How stages run

- Each stage is handled by one Execution Agent.
- A stage can be set to wait for your review. For a stage that is **Awaiting your review**, you decide whether it can go on.
- Send-back lines return work to an earlier stage; each line says when to send back. Each send-back line can be taken only a limited number of times in a round; past that, the flow pauses and the Project Agent decides.
- On Claude Code, Codex and Antigravity, a stage can run one-shot: in a fresh conversation that ends when the stage is done. For a one-shot stage you can open its hand-off pack, its result and the ledger, which records what each run cost. Hermes and pi cannot run one-shot stages.
- A one-shot stage can have up to 6 subagents, each looking at one aspect of the work. The reviewer reads their conclusions, and the app always checks one full text.

![A running flow: UI, Test and Review are done; Deploy is running](/images/usage-flow-running.png)

## Several flows in one project

A project can have more than one flow. When it has two or more, the sidebar and the org chart group Execution Agents by flow, each under a header you can collapse.

## Coding projects

For projects that ship code, the Project Agent builds the flow from pstack's playbooks. See [pstack for coding projects](/concepts/pstack).
