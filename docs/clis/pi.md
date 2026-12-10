---
title: "pi"
summary: "Install pi, sign in to a provider, and learn what pi can and cannot do in Demiurge."
read_when:
  - You want agents to run on pi
  - Demiurge says "pi not found" or pi lists no models
---

Demiurge runs agents on pi, the `pi` command. You can choose pi when you add an agent, swap an agent's brain, or pick the brain for a role in a flow.

## Install and sign in

<Steps>
  <Step title="Install pi">
    Follow the instructions in the [pi coding agent repository](https://github.com/earendil-works/pi/tree/main/packages/coding-agent). If Demiurge cannot find it, it shows **pi not found**.
  </Step>
  <Step title="Sign in to a provider">
    In a terminal, run `pi auth login <provider>` and sign in as the screen says. Model usage is billed by your own plan with the provider. **Settings → Accounts** shows the command to use. pi's default folder is `~/.pi/agent`.
  </Step>
</Steps>

## How Demiurge uses pi

- **Models.** The model menu shows the list that pi itself gives. Only providers you signed in to appear. If pi lists no models, the account may not be signed in to any provider yet.
- **Effort.** pi takes off, minimal, low, medium, high, xhigh and max.
- **Usage.** You can see pi's token usage. You cannot see the provider's quota.
- **Status.** Demiurge includes its own pi extension, which reports when pi is busy or idle and when it hits an error.
- **Steer.** A Steer for pi is typed into its terminal. While pi works, it takes the message after the current step. While pi is idle, the message waits for the next turn.

## Limits

<Warning>
pi has no permission system, so it can only run hands-off. Only Demiurge's delete guard protects you. It is on by default and blocks an Execution Agent's recursive deletes outside its working folders.
</Warning>

- pi cannot pause tools.
- pi has no native mode. It always runs in a terminal.
- pi cannot run one-shot flow stages.
- The capability level **Read** gives pi read-only tools. It takes effect the next time pi starts.
