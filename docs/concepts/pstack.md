---
title: "pstack for coding projects"
summary: "For projects that ship code, the Project Agent builds the flow from pstack's playbooks, and a different CLI reviews the code before it ships."
read_when:
  - Your project ships code
  - You want to know which stages a coding flow has
---

**The best practice for pstack automation.** For projects that ship code, the Project Agent builds the flow from [pstack](https://github.com/cursor/plugins/tree/main/pstack)'s playbooks (feature, bug fix, refactoring, performance), and a different CLI reviews the code before it ships.

[pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan (MIT License) is bundled with Demiurge as a built-in skill. Demiurge is not affiliated with pstack's author or Cursor.

## The default coding flow

For a project that ships code, the Project Agent plans these stages by default:

<Steps>
  <Step title="Spec">
    A spec for the work.
  </Step>
  <Step title="Spec review">
    A review of the spec.
  </Step>
  <Step title="Build">
    One stage builds the change from start to finish. It learns pstack, follows the playbook named for this round, starts its own subagents and works up to opening a pull request.
  </Step>
  <Step title="Code review">
    A stage on a different CLI from the build stage reviews the change with pstack's interrogate and keeps only the issues it can back with evidence.
  </Step>
  <Step title="Ship">
    A stage merges the change by pstack's Shipping playbook. Before it deploys, it asks you.
  </Step>
</Steps>

Code that depends on other code goes to one build stage. The Project Agent splits the work into parallel build stages only for results that do not depend on each other, such as two separate services.

## One playbook per round

Each round names the pstack playbook it uses:

| Work | Playbook |
|---|---|
| Find out why something happens | investigation |
| Fix a bug | bug-fix |
| Add a feature | feature |
| Restructure code | refactoring |
| Make it faster | perf-issue |

When the Project Agent is not sure, it uses feature.

## Who decides what

- The build stage's brain is chosen from Demiurge's delegation knowledge. The build stage picks the models for its own subagents.
- Development trade-offs are decided by the agents and written in their report.
- Only questions about the flow, and steps that should stop for you, such as deploying or deleting data, are asked of you. They show up under [Needs you](/concepts/needs-you).

## Auto-Swarm and pstack

Auto-Swarm is Demiurge's own feature, not pstack's `swarm` skill. See [Flows and Auto-Swarm](/concepts/flows).
