---
title: "Hermes"
summary: "Install Hermes, sign in with your own account, and learn how Demiurge uses Hermes profiles."
read_when:
  - You want agents to run on Hermes
  - A Hermes agent shows a sign-in card
---

Demiurge runs agents on Hermes, the `hermes` command. You can choose Hermes when you add an agent, swap an agent's brain, or pick the brain for a role in a flow.

## Install and sign in

<Steps>
  <Step title="Install Hermes">
    Follow the instructions in the [Hermes repository](https://github.com/NousResearch/hermes-agent).
  </Step>
  <Step title="Sign in with your own account">
    In a terminal, run `hermes auth add <provider>` and sign in as it asks. Model usage is billed by your own plan with the provider.
  </Step>
</Steps>

## How Demiurge uses Hermes

- **One profile per agent.** Demiurge makes a Hermes profile for each Hermes agent in `~/.hermes/profiles`. Its name starts with `wb-`, and it uses your own Hermes sign-in. Demiurge writes only to the `wb-` profiles it made and does not switch your default profile.
- **Models.** Hermes gives no model list. Enter the model as `provider/model`, for example `deepseek/deepseek-v4-pro`.
- **Effort.** Hermes takes none, minimal, low, medium, high, xhigh, max and ultra.
- **New conversations.** Changing the model or effort, or swapping an agent back to Hermes from another CLI, starts a new conversation.
- **Usage.** You can see each Hermes agent's token usage.
- **Sign-in card.** If an agent's profile has no sign-in for its provider, the agent shows a sign-in card. Run `hermes auth add <provider>` in a terminal to fix it.

<Warning>
When you permanently remove a Hermes agent, Demiurge also deletes its Hermes profile, including its conversations and memory, with `hermes profile delete`. This cannot be undone. The confirmation says so before you remove it.
</Warning>

## Limits

- Hermes cannot run one-shot flow stages.
- Hermes has no native mode. It always runs in a terminal.
- A Steer for a Hermes agent waits until its next turn starts.
