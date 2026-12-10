---
title: "Needs you"
summary: "Where questions, approvals, flow decisions and stuck agents wait for you, and how Demiurge notifies you."
read_when:
  - An agent is waiting for you
  - You want to change how Demiurge notifies you
---

Questions, approvals, flows waiting for a decision and stuck agents are gathered in one place, grouped by reason. Each card notifies you once.

![Needs you: an agent asks which main color to use for dark mode](/images/usage-needs-you.png)

## Where to find it

The title bar shows **Needs you** with the number of items waiting. Click it to open **Approvals & questions** in the right pane on the first waiting item.

Items are grouped in this order:

| Group | What waits there |
|---|---|
| Needs your answer | An agent asked you a question. |
| Needs your approval | A card wants a yes or no, for example a flow proposal or a brain swap. |
| Flow waiting for your decision | A stage waits for your review, or a round is paused. |
| Sign-in expired | A CLI says it is signed out. |
| Limit reached | A CLI says its quota is used up. |
| Stuck or error | An agent sits on its own confirmation screen, or has an error. |

When an approval or question card has focus, press 1–9 to pick an option.

## Notifications

Demiurge notifies you with macOS notifications at the top right of the screen. In **Settings → Notifications** you choose which ones you get:

- **Notify when an agent needs you**
- **Notify on errors**
- **Notify when a turn ends**

**Phone push (ntfy)** is off by default. When it is on and cards wait for your review, a notification goes to your phone with how many cards are waiting and the numbers of the request cards. It does not send card contents, project names or agent names. The notification goes through an ntfy server (by default ntfy.sh, an external service).

## CLI screens Demiurge handles for you

Agent CLIs sometimes stop on a screen and wait. Demiurge reads these screens so that agents do not wait without you knowing:

- **Folder trust (Claude Code):** Demiurge answers only for folders it would answer for anyway. If the folder declares hooks, Demiurge still answers and shows you the warning text in a notification. A trust screen it does not recognize, it does not answer; it notifies you instead. See [Trust the folder](/start/first-project#trust-the-folder).
- **Auto mode setup (Claude Code 2.1.340):** Demiurge closes these screens for Execution Agents. For the Main Agent and Project Agents, it notifies you instead.
- **Claude API errors:** when Claude Code stops on an API error, Demiurge retries after 30 seconds, 2 minutes and 5 minutes. It notifies you only if all three retries fail.
- **Confirmations for Execution Agents:** these follow **When a CLI guard wants to ask** in [Execution Agent permissions](/concepts/agents#execution-agent-permissions).
