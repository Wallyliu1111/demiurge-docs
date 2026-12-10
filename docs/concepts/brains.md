---
title: "Brains"
summary: "A brain is the CLI, model and effort level an agent runs on. How brains are chosen, and how to swap one."
read_when:
  - You are choosing a CLI, model and effort level for an agent
  - You want to move an agent to another CLI or model
---

An agent's brain is the CLI, model and effort level it runs on. You choose a brain when you start a new chat, add an agent, swap a brain, or set a role in a flow.

## CLIs

Demiurge works with [Claude Code](/clis/claude-code), [Codex](/clis/codex), [Antigravity](/clis/antigravity), [Hermes](/clis/hermes) and [pi](/clis/pi). Each CLI runs on your own account.

## Models and effort levels

Every brain needs an effort level. The levels depend on the CLI:

| CLI | Effort levels |
|---|---|
| Claude Code, Antigravity | low, medium, high, xhigh, max |
| Codex | depends on the model (usually minimal to xhigh) |
| pi | off, minimal, low, medium, high, xhigh, max |
| Hermes | none, minimal, low, medium, high, xhigh, max, ultra |

In the brain menu, **Reload model list** reads the model list again. For a model that is not listed, choose **Custom…** and type its **Model name**.

When Demiurge starts, and every 6 hours, it compares the model lists of Codex and Antigravity with the ones it knows. If they differ, the Main Agent looks the models up again, using your own CLI quota.

## How agents choose brains

Before the Main Agent or a Project Agent picks a brain, it reads Demiurge's built-in delegation knowledge (how to choose CLIs, models and effort levels) and checks which CLIs, models and effort levels this Mac has.

A Project Agent can mix CLIs in one flow. It gives a reviewing stage a different CLI or model from the stage it checks.

## Swap a brain

Open the agent menu and choose **Swap brain…**. If the agent is running, it is first asked to write a hand-off; this waits up to 3 minutes. When the new brain is on another CLI, the agent starts a new conversation and picks up from the hand-off.

Agents can also ask for a brain swap. The swap happens only after you approve it under [Needs you](/concepts/needs-you).

For agents in a flow, a brain swap can wait until the round ends; the agent swaps as soon as the round is over. If the swap fails, it is tried again the next time the agent restarts. The flow panel shows which flow's round the swap is waiting for.
