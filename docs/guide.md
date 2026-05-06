# Guide

## What is open-in-agent?

`open-in-agent` is a small React component (and vanilla JS utility) that lets users open a task directly in an AI coding agent by clicking a button. The prompt is pre-filled — the user just presses Enter to start.

```tsx
<OpenInAgent
  prompt="Install and configure PostgreSQL on this machine"
  agents={['claude', 'cursor', 'codex']}
  theme="colorful"
/>
```

It works by constructing an OS deep link (`claude://code/new?q=…`, `cursor://anysphere.cursor-deeplink/prompt?text=…`, etc.) and triggering `window.location.href`. The OS routes it to the correct installed app.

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
      agent="claude"
    />
  );
}
```

<div class="demo-row">
  <button class="demo-btn" style="background:#CC785C;color:#fff">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 19h3l1.6-4h6.8L17 19h3L12 2zm0 5 2.3 5.5H9.7L12 7z"/></svg>
    Open in Claude
  </button>
  <button class="demo-btn" style="background:#1A1A1A;color:#fff">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4 2 20 11l-9 2-4 9L4 2z"/></svg>
    Open in Cursor
  </button>
  <button class="demo-btn" style="background:#0D0D0D;color:#fff">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="3"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4m-3.2-7.8-2.8 2.8M9 15l-2.8 2.8M9 9 6.2 6.2M15 15l2.8 2.8"/></svg>
    Open in Codex
  </button>
</div>

## React component

### Single agent

Show a plain button for one specific agent:

```tsx
<OpenInAgent prompt="Debug the failing auth tests" agent="claude" />
<OpenInAgent prompt="Debug the failing auth tests" agent="cursor" />
<OpenInAgent prompt="Debug the failing auth tests" agent="codex" />
```

### Multi-agent split button

Show a split button: left side opens the first agent directly, the chevron opens a picker:

```tsx
<OpenInAgent
  prompt="Scaffold a Next.js 15 app with TypeScript and Tailwind"
  agents={['claude', 'cursor', 'codex', 'windsurf']}
/>
```

### Default picker

Omit both `agent` and `agents` to use the built-in recommended set (Claude, Claude CLI, Cursor, Codex, Windsurf, Bolt.new):

```tsx
<OpenInAgent prompt="Migrate the database schema to the latest version" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `prompt` | `string` | required | Natural language task description |
| `agent` | `AgentId` | — | Single agent — plain button |
| `agents` | `AgentId[]` | `DEFAULT_AGENT_IDS` | Multi-agent split button |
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
const { url, copied } = await openInAgent('claude', {
  prompt: 'Set up a local Postgres database',
  cwd: '/home/user/project',
});

// Just build the URL
const url = buildAgentUrl('cursor', { prompt: 'Review my recent git changes' });
```

## Themes

Three built-in themes:

<div class="demo-row" style="margin-bottom:8px">
  <button class="demo-btn" style="background:#CC785C;color:#fff">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 19h3l1.6-4h6.8L17 19h3L12 2zm0 5 2.3 5.5H9.7L12 7z"/></svg>
    colorful
  </button>
  <button class="demo-btn demo-btn-mono">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 19h3l1.6-4h6.8L17 19h3L12 2zm0 5 2.3 5.5H9.7L12 7z"/></svg>
    mono
  </button>
  <button class="demo-btn demo-btn-inherit">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 19h3l1.6-4h6.8L17 19h3L12 2zm0 5 2.3 5.5H9.7L12 7z"/></svg>
    inherit
  </button>
</div>

| Theme | Description |
|-------|-------------|
| `colorful` | Each agent's brand color as the button background. Dark dropdown. |
| `mono` | Black background, white text, monospace font, no brand colors. |
| `inherit` | Transparent background with a border. Inherits font, size, and color from its parent element. |

```tsx
<OpenInAgent prompt="…" agent="claude" theme="colorful" />
<OpenInAgent prompt="…" agent="claude" theme="mono" />
<OpenInAgent prompt="…" agent="claude" theme="inherit" />
```

## Use cases

### Install anything, OS-aware

Instead of shipping per-OS install instructions, pass a natural language prompt and let the agent figure it out:

```tsx
<OpenInAgent
  prompt="Install Redis on this machine. First detect the OS (macOS / Ubuntu / Fedora / Windows). Use the correct package manager and verify the service is running."
  agents={['claude', 'claude-cli', 'codex']}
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
  agent="claude"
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
