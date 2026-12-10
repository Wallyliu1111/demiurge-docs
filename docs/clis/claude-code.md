---
title: "Claude Code"
summary: "Install Claude Code, sign in with your own account, and see how Demiurge runs it."
read_when:
  - You want agents to run on Claude Code
  - A Claude Code agent stopped on a screen and you want to know what Demiurge does
---

Demiurge runs agents on Claude Code, the `claude` command. Any role can use it: the Main Agent, a Project Agent or an Execution Agent.

## Install and sign in

<Steps>
  <Step title="Install Claude Code">
    Follow the [Claude Code documentation](https://docs.anthropic.com/en/docs/claude-code).
  </Step>
  <Step title="Sign in with your own account">
    Sign in to Claude Code with your own account. Model usage is billed by your own plan with the provider. Demiurge never handles your model accounts or keys.
  </Step>
</Steps>

## How Demiurge uses Claude Code

- **One-shot stages.** A flow stage can run on Claude Code as a one-shot run: a fresh conversation that ends when the stage is done. See [Flows and Auto-Swarm](/concepts/flows).
- **Chat view.** Demiurge reads the conversation that Claude Code writes and shows it as a chat page. To see the terminal instead, choose **Show as terminal** in the agent's menu, or turn off **Terminal agents use the chat view** in Settings.
- **Native mode for Project Agents.** A Project Agent on Claude Code can run in native mode, without a terminal. Its replies appear as they are written. New Project Agents start in terminal mode. A native Project Agent has no usage data, so token and cost limits do not stop it.
- **Folder trust screens.** When Claude Code asks whether to trust a folder, Demiurge answers only for the folders it already answers for, such as the project folder and the agent's own folder. If the folder declares hooks, Demiurge still answers and sends you a macOS notification with the warning text. If Demiurge does not recognize a trust screen, it does not answer and notifies you instead. From v0.1.19, when Claude Code asks whether to trust a folder together with its whole git repository, Demiurge answers Yes only when it would also answer for the repository's folder; otherwise it notifies you and presses nothing.
- **Long conversations.** In **Settings → Conversation length**, you set a length for each role. Under **Long conversations**, you choose whether Claude Code compacts the conversation (the default) or starts a new one at the limit. These settings work only for Claude Code.

## Execution Agent permissions

In **Settings → Execution Agent permissions**, you choose a permission mode for each CLI:

- **Autonomous:** the CLI's own guard blocks dangerous actions.
- **Hands off:** the CLI asks nothing, and only the app's delete guard protects you.

For Claude Code, **Hands off** needs the agent's Project Agent to consent on your behalf. Until then, the agent runs **Autonomous**. When Claude Code asks a question in autonomous mode, Demiurge always stops and notifies you, so its guard stays effective.

## Recent changes

These came in [v0.1.18](/releases/v0.1.18):

- After you press Esc to stop a Claude Code turn or to leave one of its menus, the agent no longer stays marked as busy.
- When Claude Code shows one of its two auto mode setup screens, Demiurge closes it for Execution Agents. For the Main Agent and Project Agents, it notifies you instead.
- When Claude Code stops on an API error, Demiurge retries after 30 seconds, 2 minutes and 5 minutes. It notifies you only if all three retries fail.
