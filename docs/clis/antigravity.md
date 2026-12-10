---
title: "Antigravity"
summary: "Install Antigravity, sign in with your own account, and see how Demiurge runs it."
read_when:
  - You want agents to run on Antigravity
  - An Antigravity agent stopped on a trust or confirmation screen
---

Demiurge runs agents on Antigravity, the `agy` command. Any role can use it: the Main Agent, a Project Agent or an Execution Agent.

## Install and sign in

<Steps>
  <Step title="Install Antigravity">
    Install Antigravity from its [website](https://antigravity.google).
  </Step>
  <Step title="Sign in with your own account">
    Sign in to Antigravity with your own account. Model usage is billed by your own plan with the provider. This is separate from the Google sign-in for your Demiurge license, which is never a model account.
  </Step>
</Steps>

## How Demiurge uses Antigravity

- **One-shot stages.** A flow stage can run on Antigravity as a one-shot run: a fresh conversation that ends when the stage is done. See [Flows and Auto-Swarm](/concepts/flows).
- **Folder trust.** If Antigravity stops at a folder trust screen in a project you have not trusted, Demiurge notifies you. Click **Trust this folder** at the top of the project's flow page.
- **Tool confirmation screens.** When Antigravity stops to ask whether to call a tool, Demiurge notifies you once and does not answer for you. Choose an option in the agent's terminal. For Execution Agents, the setting **When a CLI guard wants to ask** in **Settings → Execution Agent permissions** decides instead.
- **Model list check.** When Demiurge starts, and every 6 hours, it compares Antigravity's model list with the one it knows. If they differ, the Main Agent looks the models up again, using your own CLI quota.
