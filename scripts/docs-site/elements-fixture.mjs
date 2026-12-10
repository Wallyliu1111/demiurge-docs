export const elementsFixture = `---
title: "Docs elements"
summary: "Hidden fixture page for docs shell visual QA."
status: "visual fixture"
applies_to: "docs shell"
beta: true
---

# Docs elements

This hidden page exercises the docs shell renderer. It is not linked from navigation, the sitemap, or the docs index.

## Text and inline code

Demiurge docs use compact developer prose with **strong emphasis**, [inline links](/start/install), inline code such as \`claude --version\`, and <Tooltip tip="A flow is a plan the Project Agent runs stage by stage">**tooltip text**</Tooltip>.

Feature labels stay inline: <Badge color="orange">Beta</Badge> <Badge color="green">Stable</Badge>

> Blockquotes should stay quiet and readable without becoming callout boxes.

### Heading level three

Use h3 sections for local structure inside a major task.

#### Heading level four

Use h4 sections sparingly for small reference clusters.

- Unordered lists should stay compact.
- List items can include \`inline code\`, **strong text**, and links.
  - Nested items should not collide with surrounding rhythm.

1. Ordered lists should keep readable spacing.
2. They should not look like step components.

Keyboard hints such as <kbd>⌘</kbd><kbd>K</kbd> should render as small controls.

## Callouts

<Tip>
Use tips for shortcuts that save setup time without changing the required path.
</Tip>

<Info>
Use info notices for contextual details that help readers choose the right route.
</Info>

<Note>
Use notes for extra constraints that matter but are not urgent.
</Note>

<Warning>
Use warnings for mistakes that can break auth, leak secrets, or leave an agent stuck on a login screen.
</Warning>

<Check>
Use check callouts to confirm a successful state after setup.
</Check>

<Say>
Use say callouts for exact text a reader can send to an agent.
</Say>

<Banner>
Use banners for short page-level state such as beta guidance, migration notices, or temporary service notes.
</Banner>

<Update>
Use updates for recent behavior changes that matter to returning readers.
</Update>

## Code

\`\`\`json5 validate=false
{ partial: true }
\`\`\`

\`\`\`ts scripts/docs-site/example.ts lines {4,10} focus=3-11
type FlowMode = "plan" | "run";

export async function startFlow(mode: FlowMode) {
  const command = mode === "run"
    ? "codex exec --json"
    : "claude --print";

  const result = await run(command, { timeoutMs: 30_000 });
  if (!result.ok) throw new Error(result.stderr);

  return {
    mode,
    status: "started",
    checkedAt: new Date().toISOString(),
  };
}
\`\`\`

\`\`\`bash expandable
claude --version
codex --version
pi --version
hermes --version
git status --short
git log --oneline -5
git diff --stat
git branch --show-current
git worktree list
git stash list
npm test
npm run typecheck
npm run build
ls flows
ls agents
cat flows/release-notes.md
cat agents/project-agent.md
tail -n 50 logs/flow.log
tail -n 50 logs/agent.log
git status --short
git log --oneline -5
git diff --stat
\`\`\`

<CodeGroup>

\`\`\`sh scripts/check-clis.sh
#!/usr/bin/env bash
set -euo pipefail

claude --version
git status --short

curl -fsSL https://docs.taiwansi.org/llms.txt \\
  | sed -n '1,16p'
\`\`\`

\`\`\`json5 agents.json5 validate=false
{
  // Keep the docs fixture close to a real agent roster.
  "agents": {
    "project-agent": {
      "enabled": true,
      "cli": "claude-code",
      "needsYou": true,
    }
  },
  "flow": {
    "stages": ["plan", "build", "review"],
    "timeoutSeconds": 30,
  }
}
\`\`\`

</CodeGroup>

<Prompt title="Agent prompt">
Summarize the state of the current flow and include the exact command that proves it.
</Prompt>

## Cards

<CardGroup cols={3}>
  <Card title="Get started" href="/start/install" icon="rocket">
    Install Demiurge, sign in, and open your first project without implicit links.
  </Card>
  <Card title="Flows" href="/concepts/flows" icon="gear">
    Plan the work in stages, hand each stage to an agent, and review the result.
  </Card>
  <Card title="Troubleshooting" href="/help/troubleshooting" icon="wrench">
    Diagnose startup, sign-in, agent, and CLI issues.
  </Card>
  <Card title="Agents" href="/concepts/agents" icon="book">
    See what each agent does and which CLI it runs on.
  </Card>
  <Card title="First project" href="/start/first-project" icon="settings">
    Review the defaults for a new project and the per-agent overrides.
  </Card>
  <Card title="Claude Code" href="/clis/claude-code" icon="globe">
    Check that the CLI is signed in before an agent needs it.
  </Card>
</CardGroup>

<CardGroup cols={1}>
  <Card title="Single column" href="/help/troubleshooting" icon="terminal">
    One-column cards should stay intentionally narrow rather than joining an auto-fit row.
  </Card>
</CardGroup>

<CardGroup cols={2}>
  <Card title="Two-column A" href="/start/install" icon="layout-dashboard">
    A two-column group should not grow into three columns.
  </Card>
  <Card title="Two-column B" href="/start/install" icon="layout-dashboard">
    Keeps paired decision cards aligned on desktop.
  </Card>
  <Card title="Two-column C" href="/start/install" icon="layout-dashboard">
    Wraps to the next row without changing the requested column count.
  </Card>
  <Card title="Two-column D" href="/start/install" icon="layout-dashboard">
    Gives visual smoke enough items to count row geometry.
  </Card>
</CardGroup>

<CardGroup cols={4}>
  <Card title="Four-column A" href="/concepts/agents" icon="sparkles">
    Compact card.
  </Card>
  <Card title="Four-column B" href="/concepts/agents" icon="sparkles">
    Compact card.
  </Card>
  <Card title="Four-column C" href="/concepts/agents" icon="sparkles">
    Compact card.
  </Card>
  <Card title="Four-column D" href="/concepts/agents" icon="sparkles">
    Compact card.
  </Card>
</CardGroup>

## Encoded anchor: target

This heading verifies cross-page navigation to an encoded fragment identifier.

## Columns

<Columns>
  <Card title="CLI guide" href="/clis/claude-code" icon="globe">
    Compare CLI setup paths without changing the page rhythm.
  </Card>
  <Card title="Agent guide" href="/concepts/agents" icon="sparkles">
    Keep adjacent cards aligned when content lengths differ.
  </Card>
</Columns>

<Columns cols={4}>
  <Card title="Column A" href="/concepts/agents" icon="settings">
    Honors explicit Columns attrs too.
  </Card>
  <Card title="Column B" href="/concepts/agents" icon="settings">
    Honors explicit Columns attrs too.
  </Card>
  <Card title="Column C" href="/concepts/agents" icon="settings">
    Honors explicit Columns attrs too.
  </Card>
  <Card title="Column D" href="/concepts/agents" icon="settings">
    Honors explicit Columns attrs too.
  </Card>
</Columns>

## Tiles and panels

<Snippet file="./snippet-fixture.md" />

<TileGroup>
  <Tile title="Release notes" href="/releases/v0.1.19" icon="book">
    Compact routing links should work without becoming another full card grid.
  </Tile>
  <Tile title="Flow help" href="/help/troubleshooting" icon="terminal">
    Tiles are useful for dense secondary navigation.
  </Tile>
</TileGroup>

<Panel title="Reusable guidance">
Panels hold short reusable docs fragments without looking like alerts.
</Panel>

## Editorial elements

<Lead>
Use lead text for blog posts, release writeups, and opinionated setup guides where the opening paragraph needs more presence than normal body copy.
</Lead>

<PullQuote cite="Demiurge docs editorial rule">
Show the operational consequence, not just the feature name.
</PullQuote>

<StatGrid>
  <Stat value="4m" label="median setup check" delta="-32%">
    Good for lightweight outcome summaries inside a post.
  </Stat>
  <Stat value="19" label="localized docs trees" />
  <Stat value="0" label="indexed hidden fixtures" delta="expected" />
</StatGrid>

<Chart type="bar" title="Docs reader paths" subtitle="example fixture" unit="%">
Install,42
Flows,28
Agents,18
CLIs,12
</Chart>

<Chart type="line" title="Beta adoption" subtitle="illustrative weekly trend" labels="Mon,Tue,Wed,Thu,Fri" values="12,18,24,31,39" unit="%" />

<Chart type="area" title="Docs deploy volume" subtitle="example weekly count" labels="Mon,Tue,Wed,Thu,Fri" values="16,24,22,37,48" />

<Chart type="donut" title="Support mix" subtitle="example issue categories">
Install,31
Flows,27
Agents,24
CLIs,18
</Chart>

<CTA title="Write the next flow guide" eyebrow="Authoring flow" href="/concepts/flows" label="Open flows" secondaryHref="/concepts/agents" secondaryLabel="Review agents">
Use a CTA when a long-form article has one obvious next action. Keep it specific.
</CTA>

<CTAGroup>
  <CTACard title="Release post template" href="/releases/v0.1.19" label="Read notes" icon="book" kicker="Blog pattern">
    CTA cards work for related posts, migration paths, and follow-up reading.
  </CTACard>
  <CTACard title="Flow checklist" href="/concepts/flows" label="Open checklist" icon="terminal" kicker="Ops pattern">
    Keep action cards denser than product marketing cards.
  </CTACard>
</CTAGroup>

## Steps

<Steps>
  <Step title="Install Demiurge">
    Open the downloaded app and drag it to Applications.

    \`\`\`sh
    claude --version
    \`\`\`

    Continue with the next step only after the version prints cleanly.
  </Step>
  <Step title="Sign in">
    Sign in with Google and pick the project folder.
  </Step>
  <Step title="Verify the agents">
    Confirm each agent answers before adding more CLIs.
  </Step>
</Steps>

## Tabs

<Tabs>
  <Tab title="Claude Code">
    \`\`\`sh
    claude --version
    \`\`\`
  </Tab>
  <Tab title="Codex">
    \`\`\`sh
    codex --version
    \`\`\`
  </Tab>
</Tabs>

## Accordions

<AccordionGroup>
  <Accordion title="What should be visible?">
    Accordion summaries should be scannable, and their body text should not look like nested cards.

    <Accordion title="Can a link reveal nested content?">
      ### Nested disclosure target

      A direct link or table-of-contents link should open both disclosures and bring this heading into view.

      <details class="release-source-toggle">
        <summary>Sources and complete change list</summary>

        ### Release source target

        Source details remain reachable through nested disclosures and direct links.
      </details>
    </Accordion>
  </Accordion>
  <Expandable title="What can be expanded?">
    Expandables use the same quiet disclosure treatment as accordions.
  </Expandable>
  <Accordion title="What should stay quiet?">
    Long reference details should remain readable without stealing attention from the surrounding page.
  </Accordion>
</AccordionGroup>

## Parameters

<ParamField path="agents.cli" type="string" required>
Chooses which CLI an agent runs on, such as Claude Code or Codex.
</ParamField>

<ParamField path="agents.needsYou" type="boolean" default="true">
Controls whether an agent asks you before it applies a change.
</ParamField>

<ParamField path="agents.profiles" type="record">
Defines multiple profiles for the same agent.
</ParamField>

<Property name="session.status" type="enum" default="idle">
Property blocks share the parameter renderer for setting, response, and schema details.
</Property>

<ResponseField name="ok" type="boolean" required>
Response fields use the same dense reference layout.
</ResponseField>

## Diagram

<Mermaid>
sequenceDiagram
  participant User
  participant Agent
  User->>Agent: start the flow
  Agent-->>User: stage done
</Mermaid>

\`\`\`mermaid
flowchart LR
  A["Ready<br>state"] --> B["Rendered"]
\`\`\`

<Mermaid>
stateDiagram-v2
  [*] --> Ready
  Ready --> Complete
  Complete --> [*]
</Mermaid>

<Mermaid>
flowchart LR
  Broken -->
</Mermaid>

## Frame

<Frame caption="Demiurge docs frame">
  ![Demiurge logo](/assets/logo.png)
</Frame>

## Table

| Surface | Purpose | Status |
| --- | --- | --- |
| Main Agent | Routes the request | Ready |
| Project Agent | Plans the flow | Ready |
| Flow | Runs stage by stage | Needs you |
`;
