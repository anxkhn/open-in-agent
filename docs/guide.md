# Guide

## What is open-in-agent?

`open-in-agent` has two integration modes. The npm package gives React/Next and vanilla JS apps a full-featured button with agent pickers, payloads, callbacks, working-directory hints, and clipboard fallback for agents that cannot accept prompts through deep links. The hosted badge mode gives READMEs, docs, and static HTML a small SVG button that links directly into prompt-capable agents.

```tsx
<OpenInAgent
  prompt="Install and configure PostgreSQL on this machine"
  agents={['claude-cli', 'cursor', 'codex']}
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
      prompt="Install Redis on this machine. Detect the OS and use the correct package manager."
      agent="claude-cli"
    />
  );
}
```

<div class="demo-row">
  <AgentButton agent="claude-cli" prompt="Install and configure PostgreSQL on this machine" />
  <AgentButton agent="cursor" prompt="Install and configure PostgreSQL on this machine" />
  <AgentButton agent="codex" prompt="Install and configure PostgreSQL on this machine" />
</div>

## React component

### Single agent

Show a plain button for one specific agent:

```tsx
<OpenInAgent prompt="Debug the failing auth tests" agent="claude-cli" />
<OpenInAgent prompt="Debug the failing auth tests" agent="cursor" />
<OpenInAgent prompt="Debug the failing auth tests" agent="codex" />
```

### Multi-agent split button

Show a split button: left side opens the first agent directly, the chevron opens a picker:

```tsx
<OpenInAgent
  prompt="Scaffold a Next.js 15 app with TypeScript and Tailwind"
  agents={['claude-cli', 'cursor', 'codex', 'windsurf']}
/>
```

### Default agent

Omit both `agent` and `agents` to render a single Claude Code button:

```tsx
<OpenInAgent prompt="Migrate the database schema to the latest version" />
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
  prompt: 'Set up a local Postgres database',
  cwd: '/home/user/project',
});

// Just build the URL
const url = buildAgentUrl('cursor', { prompt: 'Review my recent git changes' });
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

### Install anything, OS-aware

Instead of shipping per-OS install instructions, pass a natural language prompt and let the agent figure it out:

```tsx
<OpenInAgent
  prompt="Install Redis on this machine. First detect the OS (macOS / Ubuntu / Fedora / Windows). Use the correct package manager and verify the service is running."
  agents={['claude-cli', 'claude-vscode', 'codex']}
  label="Install Redis"
/>
```

### Pass structured context

Add a `payload` for structured data the agent should see alongside the prompt:

```tsx
<OpenInAgent
  prompt="The test below is failing. Identify the root cause and fix it."
  payload={{
    file: 'src/auth/token.test.ts',
    error: "Expected 'Bearer abc' but received undefined",
    line: 47,
  }}
  agent="claude-cli"
/>
```

The payload is appended as a JSON block inside the prompt string — no extra API surface.

### Collect results via webhook

```tsx
<OpenInAgent
  prompt="Run the full benchmark suite and report p95 latency per endpoint"
  callbackUrl="https://myapp.com/api/agent-results"
  agent="codex"
  label="Run benchmarks"
/>
```

The `callbackUrl` is appended as a plain-English instruction: *"When the task is complete, POST the result to …"*

### Custom label and style

```tsx
<OpenInAgent
  prompt="Security-review this PR for OWASP top-10 vulnerabilities"
  agent="claude-cli"
  theme="mono"
  label="Security review"
/>

<OpenInAgent
  prompt="…"
  agent="cursor"
  theme="inherit"
  showIcon={false}
  style={{ borderRadius: '9999px' }}
/>
```
