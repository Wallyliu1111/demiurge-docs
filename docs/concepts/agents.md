---
title: "Agents and roles"
summary: "The Main Agent, Project Agents and Execution Agents: what each one does, where you see them, and what Execution Agents may do."
read_when:
  - You want to know which agent does what
  - You want to set what Execution Agents may do on your Mac
---

Demiurge runs a team of agents. Each agent has its own brain (CLI, model and effort level), its own working folder and its own memory.

## Roles

| Role | What it does |
|---|---|
| Main Agent | The overall manager. It opens projects and finds each project's Project Agent. There is only one on a computer. |
| Project Agent | In charge of one project. It plans the flow, hands out work, and brings what needs your decision into the conversation. Each project has one. |
| Execution Agent | Handles one stage of a project's flow, for example writing the spec, writing code or reviewing. |

Any of these agents can start subagents to help when needed.

## Where you see them

The sidebar groups projects by folder. The Main Agent is at the top. Under each project's Project Agent are its Execution Agents and its flows. When a project has two or more flows, the sidebar and the org chart group Execution Agents by flow, each under a header you can collapse.

Each agent has its own terminal or chat page. Claude Code and Codex agents that run in a terminal are shown as a chat, drawn from the CLI's own conversation log. To see the terminal instead, choose **Show as terminal** in the agent's menu.

The agent menu holds actions such as **Stop** and **Swap brain…**. Right-clicking an agent in the sidebar opens the same menu.

## How agents work together

Agents send each other mail: they hand out tasks, ask questions, request approvals and publish results. You can read this mail in the **Inbox**. When an agent needs a decision from you, it shows up under [Needs you](/concepts/needs-you).

When you quit Demiurge, your agents can keep running in the background; when you open it again, it reconnects to them. See [When you quit](/start/updating#when-you-quit).

## Execution Agent permissions

**Settings → Agents → Execution Agent permissions** has three parts:

- **Permission mode for each CLI.**
- **When a CLI guard wants to ask**: what Demiurge does when a CLI asks for confirmation. The default is **Allow for me**. Screens Demiurge does not recognize always stop and notify you.
- **Delete guard**: on by default. It blocks recursive deletes (for example `rm -rf`) that Execution Agents run outside their working folders. It works with all five CLIs, also while Demiurge is closed and agents keep running in the background. You can add other folders that may be deleted from.

<Warning>
The delete guard does not cover Execution Agents in native mode, and it does not catch deliberate workarounds, such as storing `rm` in a variable first.
</Warning>
