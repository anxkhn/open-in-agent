# Guide

## What is open-in-agent?

`open-in-agent` has two integration modes. The npm package gives React/Next and vanilla JS apps a full-featured button with agent pickers, payloads, callbacks, working-directory hints, and clipboard fallback for agents that cannot accept prompts through deep links. The hosted badge mode gives READMEs, docs, and static HTML a small SVG button that links directly into prompt-capable agents.

```tsx
<OpenInAgent
  prompt="Reproduce the failing checkout flow locally, inspect src/checkout/session.ts, and ship the smallest safe fix."
  agents={['claude-cli', 'cursor', 'codex', 'windsurf']}
  theme="colorful"
/>
```

Both modes build OS deep links (`claude-cli://open?q=…`, `cursor://anysphere.cursor-deeplink/prompt?text=…`, etc.). The component can copy prompts to clipboard when a tool lacks prompt-link support; static badges intentionally cannot, so they only target agents that accept the prompt in the URL.

## Installation

::: code-group

```sh [npm]
npm install open-in-agent
```

```sh [pnpm]
pnpm add open-in-agent
```

```sh [yarn]
yarn add open-in-agent
```

:::

React 18+ is a peer dependency for the component. The [`/core` export](/api#core-export) is framework-agnostic.

## Quick start

```tsx
import { OpenInAgent } from 'open-in-agent';

export function MyDocs() {
  return (
    <OpenInAgent
      prompt="Set up this repo locally, run the test suite, and fix any setup or dependency issues you hit."
      agent="claude-cli"
    />
  );
}
```

<div class="demo-row">
  <AgentButton agent="claude-cli" prompt="Set up this repo locally, run the test suite, and fix any setup or dependency issues you hit." />
  <AgentButton agent="cursor" prompt="Review the current branch for risky auth changes before merge." />
  <AgentButton agent="codex" prompt="Run the benchmark suite and summarize p95 latency regressions." />
</div>

## React component

### Single agent

Show a plain button for one specific agent:

```tsx
<OpenInAgent prompt="Review the current diff for accessibility regressions and patch the highest-impact issues." agent="claude-cli" />
<OpenInAgent prompt="Audit this route for unsafe auth assumptions and add focused tests." agent="cursor" />
<OpenInAgent prompt="Run the affected tests and fix the checkout session regression." agent="codex" />
```

### Multi-agent split button

Show a split button: left side opens the first agent directly, the chevron opens a picker:

```tsx
<OpenInAgent
  prompt="Investigate the failing GitHub Actions job. Reproduce it locally, identify the root cause, and make the smallest safe fix."
  agents={['claude-cli', 'cursor', 'codex', 'windsurf']}
/>
```

### Default agent

Omit both `agent` and `agents` to render a single Claude Code button:

```tsx
<OpenInAgent prompt="Apply the v3 SDK migration guide to this repo and run the affected tests." />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `prompt` | `string` | required | Natural language task description |
| `agent` | `AgentId` | `DEFAULT_AGENT_ID` (`claude-cli`) | Single agent — plain button |
| `agents` | `AgentId[]` | — | Multi-agent split button |
| `theme` | `Theme` | `'colorful'` | Visual style |
| `label` | `string` | `"Open in <Name>"` | Override button text |
| `showIcon` | `boolean` | `true` | Show/hide agent icon |
| `payload` | `Record<string, unknown>` | — | Structured JSON context, appended to prompt |
| `callbackUrl` | `string` | — | Webhook for results; appended as instruction |
| `cwd` | `string` | — | Working directory, forwarded where supported |
| `className` | `string` | — | CSS class on root element |
| `style` | `CSSProperties` | — | Inline style on root element |
| `onOpen` | `(agent, url, copied) => void` | — | Called after the link fires |

## Vanilla JS

The `/core` export works without React:

```ts
import { openInAgent, buildAgentUrl } from 'open-in-agent/core';

// Navigate + clipboard fallback for non-URL agents
const { url, copied } = await openInAgent('claude-cli', {
  prompt: 'Open this monorepo, install dependencies, run pnpm test, and fix the first failing package.',
  cwd: '/home/user/project',
});

// Just build the URL
const url = buildAgentUrl('cursor', {
  prompt: 'Review the current branch for risky auth changes before merge.',
});
```

## Themes

Three built-in themes:

<div class="demo-row" style="margin-bottom:8px">
  <AgentButton agent="claude-cli" prompt="Review my last commit for security issues" theme="colorful" label="colorful" />
  <AgentButton agent="claude-cli" prompt="Review my last commit for security issues" theme="mono" label="mono" />
  <AgentButton agent="claude-cli" prompt="Review my last commit for security issues" theme="inherit" label="inherit" />
</div>

| Theme | Description |
|-------|-------------|
| `colorful` | Minimal neutral button with each agent's color logo. |
| `mono` | Black background, white text, monospace font, no brand colors. |
| `inherit` | Transparent background with a border. Inherits font, size, and color from its parent element. |

```tsx
<OpenInAgent prompt="…" agent="claude-cli" theme="colorful" />
<OpenInAgent prompt="…" agent="claude-cli" theme="mono" />
<OpenInAgent prompt="…" agent="claude-cli" theme="inherit" />
```

## Use cases

### README or docs: one-click local setup

Add a button beside example apps, starter kits, or integration guides:

```tsx
<OpenInAgent
  prompt="Set up this example locally. Install dependencies, create any required .env files from examples, run the app, and fix setup drift in the docs."
  agents={['claude-cli', 'claude-vscode', 'codex']}
  label="Run this example"
/>
```

For Markdown-only docs, use a badge:

```md
[![Open in Claude Code](https://open-in-agent.anaskhaaan-28.workers.dev/badge/claude-cli?label=Run%20example)](claude-cli://open?q=Set%20up%20this%20example%20locally%20and%20fix%20setup%20drift)
```

### CI failure dashboards

Send the failing workflow, command, and commit with the prompt:

```tsx
<OpenInAgent
  prompt="Reproduce this CI failure locally, inspect the changed files, and fix the root cause without broad refactors."
  payload={{
    workflow: 'test.yml',
    job: 'unit-tests',
    sha: '8f14e45',
    failingCommand: 'pnpm test --filter @acme/auth',
  }}
  agents={['claude-cli', 'cursor', 'codex']}
  label="Fix failed job"
/>
```

### Error tracking and observability

Open an agent from a Sentry, Datadog, or internal incident page with stack and release context:

```tsx
<OpenInAgent
  prompt="Investigate this production error, add a regression test, and patch the smallest affected surface."
  payload={{
    issue: 'SENTRY-9281',
    route: '/checkout',
    release: '2026.05.07-4',
    file: 'src/checkout/session.ts',
    line: 47,
    error: 'TypeError: session.user is undefined',
  }}
  agent="claude-cli"
/>
```

### Support escalations

Use it in internal tools where the agent needs account, flag, and ticket context:

```tsx
<OpenInAgent
  prompt="Reproduce this customer issue locally, inspect feature flags and account state, and propose a fix or a clear next diagnostic."
  payload={{
    accountId: 'acct_123',
    plan: 'enterprise',
    flags: ['new-checkout', 'tax-v2'],
    ticket: 'SUP-4812',
  }}
  callbackUrl="https://myapp.com/api/support/SUP-4812/agent-result"
  agent="claude-cli"
  label="Investigate ticket"
/>
```

### Design system and framework migrations

```tsx
<OpenInAgent
  prompt="Migrate usages of <OldButton> to <Button variant='primary'>. Update imports, preserve behavior, and run affected tests."
  agents={['claude-cli', 'claude-vscode', 'cursor']}
  label="Migrate button API"
/>
```

### Performance investigations

Ask the agent to run repeatable checks and report back through a webhook:

```tsx
<OpenInAgent
  prompt="Run the benchmark suite three times, compare p95 latency to the baseline, and identify the likely regression."
  payload={{ baselineSha: '4db1c7a', candidateSha: '8f14e45' }}
  callbackUrl="https://myapp.com/api/perf-runs/checkout-9281"
  agent="codex"
  label="Investigate latency"
/>
```

### Custom label and style

```tsx
<OpenInAgent
  prompt="Review this PR for OWASP top-10 and dependency-risk issues. Patch obvious problems and leave notes for anything that needs product input."
  agent="cursor"
  theme="inherit"
  label="Security review"
/>
```
