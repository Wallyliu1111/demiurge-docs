---
title: "Overview"
summary: "Demiurge is a Mac app that turns the coding-agent CLIs on your Mac into one team."
read_when:
  - You are new to Demiurge
  - You want to know what Demiurge does before you install it
---

# Demiurge

**Different AIs. One project. One team.**<br />
The best practice for pstack automation.

![Demiurge: the overview lists six agents on five CLIs: Claude Code, Codex, Antigravity, Hermes and pi](/images/screenshot.png)

<Columns>
  <Card title="Install" href="/start/install" icon="download">
    Download Demiurge for your Mac and activate your free early-access license.
  </Card>
  <Card title="Your first project" href="/start/first-project" icon="folder-open">
    Describe what the project needs, pick its folder and approve the first flow.
  </Card>
  <Card title="Flows and Auto-Swarm" href="/concepts/flows" icon="workflow">
    The Project Agent plans the work as a flow; the app runs it stage by stage.
  </Card>
  <Card title="Agent CLIs" href="/clis/claude-code" icon="terminal">
    Claude Code, Codex, Antigravity, Hermes and pi, each signed in with your own account.
  </Card>
</Columns>

## What is Demiurge?

Demiurge is a Mac app that turns the coding-agent CLIs on your Mac into one team. You say what the project needs; a Project Agent plans the work as a flow; the app moves the work from stage to stage. You step in only when something needs you.

- **One team, many AIs.** A Main Agent, one Project Agent per project, and Execution Agents. Each agent has its own brain (CLI, model and effort level), its own working folder and its own memory. See [Agents and roles](/concepts/agents) and [Brains](/concepts/brains).
- **Auto-Swarm.** The Project Agent breaks the work into a flow and delegates each stage to an agent with its own CLI, model and effort level. After you approve the flow, the app runs each stage, and stages that do not depend on each other run side by side. See [Flows and Auto-Swarm](/concepts/flows).
- **pstack, automated.** For projects that ship code, the Project Agent builds the flow from pstack's playbooks (feature, bug fix, refactoring, performance), and a different CLI reviews the code before it ships. See [pstack for coding projects](/concepts/pstack).
- **Needs you.** Questions, approvals, flows waiting for a decision and stuck agents are gathered in one place, grouped by reason. Each card notifies you once. See [Needs you](/concepts/needs-you).
- **See every agent work.** Each agent has its own terminal or chat page.
- **Keeps going.** When you quit Demiurge, your agents can keep running in the background; when you open it again, it reconnects to them.

## What you need

- A Mac with Apple silicon (M1 or later) running macOS 12 Monterey or later.
- A Google account, to activate your free Demiurge early-access license.
- At least one supported [agent CLI](/clis/claude-code), installed and signed in with your own account. Model usage is billed by your own plan with each provider; Demiurge never handles your model accounts or keys.

Demiurge is in early access: features and screens still change from release to release. See the [release notes](/releases/v0.1.18).
