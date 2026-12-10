---
title: "Codex"
summary: "Install the Codex CLI, sign in with your own account, and hand agents to the Codex App."
read_when:
  - You want agents to run on Codex
  - You want to continue a Codex agent in the Codex App
---

Demiurge runs agents on the Codex CLI, the `codex` command. Any role can use it: the Main Agent, a Project Agent or an Execution Agent.

## Install and sign in

<Steps>
  <Step title="Install the Codex CLI">
    Follow the instructions in the [Codex CLI repository](https://github.com/openai/codex).
  </Step>
  <Step title="Sign in with your own account">
    Sign in to Codex with your own account. Model usage is billed by your own plan with the provider. Demiurge never handles your model accounts or keys.
  </Step>
</Steps>

## How Demiurge uses Codex

- **One-shot stages.** A flow stage can run on Codex as a one-shot run: a fresh conversation that ends when the stage is done. See [Flows and Auto-Swarm](/concepts/flows).
- **Chat view.** Demiurge reads the conversation that Codex writes and shows it as a chat page. To see the terminal instead, choose **Show as terminal** in the agent's menu, or turn off **Terminal agents use the chat view** in Settings.
- **Fewer start-up screens.** Execution Agents on Codex skip Codex's trust and update screens.
- **Model list check.** When Demiurge starts, and every 6 hours, it compares Codex's model list with the one it knows. If they differ, the Main Agent looks the models up again, using your own CLI quota.

## Hand an agent to the Codex App

You can move a Codex agent from its terminal to the Codex App and continue there. This needs the Codex App on your Mac.

<Steps>
  <Step title="Hand it over">
    In the agent's menu, choose **Hand to Codex App**. The menu shows this for a Codex agent that runs in the terminal and already has a conversation.
  </Step>
  <Step title="Open it in the Codex App">
    The agent's status changes to **In Codex App**. On its page, click **Open in Codex App**. The first time the Codex App opens the folder, it asks whether to trust it. If it does not switch to the new conversation after you trust it, click **Open in Codex App** again.
  </Step>
  <Step title="Take it back when you want">
    Click **Take back to terminal** to run the agent in Demiurge's terminal again.
  </Step>
</Steps>

<Note>
While the Codex App handles an agent, Demiurge does not wake it up or restart it. The capability level **Read** is not enforced there; it takes effect again once the agent is back in the terminal.
</Note>
