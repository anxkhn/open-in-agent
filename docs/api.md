# API Reference

## React component

### `<OpenInAgent>`

```tsx
import { OpenInAgent } from 'open-in-agent';
```

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `prompt` | `string` | **required** | Natural language task description |
| `agent` | `AgentId` | `DEFAULT_AGENT_ID` (`claude-cli`) | Single agent — renders a plain button |
| `agents` | `AgentId[]` | — | Multi-agent split button |
| `theme` | `Theme` | `'colorful'` | Visual style: `colorful`, `mono`, or `inherit` |
| `label` | `string` | `"Open in <Name>"` | Override button text |
| `showIcon` | `boolean` | `true` | Show or hide the agent icon |
| `payload` | `Record<string, unknown>` | — | Structured JSON context, serialized and appended to the prompt |
| `callbackUrl` | `string` | — | Webhook URL; appended as a plain-English instruction |
| `cwd` | `string` | — | Working directory, forwarded to agents that support it |
| `className` | `string` | — | CSS class on the root element |
| `style` | `CSSProperties` | — | Inline style on the root element |
| `onOpen` | `(agent: AgentId, url: string, copied: boolean) => void` | — | Called after the link fires |

When both `agent` and `agents` are omitted, `DEFAULT_AGENT_ID` is used.

## Core export

Import from `open-in-agent/core` to use without React:

```ts
import { openInAgent, buildAgentUrl, getEffectivePrompt } from 'open-in-agent/core';
```

### `openInAgent(agent, options)`

Navigates to the agent's deep link and returns the result. Web agents (bolt.new) open in a new tab. Agents without prompt URL support copy the prompt to clipboard.

```ts
const { url, copied } = await openInAgent('claude-cli', {
  prompt: 'Open this monorepo, install dependencies, run pnpm test, and fix the first failing package.',
  cwd: '/home/user/project',
});
```

**Parameters:**

| Name | Type | Description |
|------|------|-------------|
| `agent` | `AgentId` | The target agent |
| `options` | `OpenOptions` | Prompt, payload, callback, cwd |

**Returns:** `Promise<{ url: string; copied: boolean }>`

---

### `buildAgentUrl(agent, options)`

Builds the deep link URL without navigating.

```ts
const url = buildAgentUrl('cursor', {
  prompt: 'Review the current branch for risky auth changes before merge.',
});
```

**Returns:** `string`

---

### `getEffectivePrompt(options)`

Returns the fully assembled prompt string (with `payload` JSON block and `callbackUrl` instruction appended, if provided). Useful if you want to inspect or log the final prompt before firing.

```ts
const text = getEffectivePrompt({
  prompt: 'Investigate this production checkout error and add regression coverage.',
  payload: {
    issue: 'SENTRY-9281',
    route: '/checkout',
    file: 'src/checkout/session.ts',
    line: 47,
  },
});
```

**Returns:** `string`

## Badge export

Import from `open-in-agent/badge` to generate the same SVG badges shipped by the hosted Worker. Badge generation intentionally accepts only `BadgeAgentId` values because static badges cannot use the component's clipboard fallback.

```ts
import { buildAgentBadgeSvg } from 'open-in-agent/badge';

const svg = buildAgentBadgeSvg('claude-cli', {
  iconVariant: 'mono',
  showIcon: true,
});
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `label` | `string` | `"Open in <Name>"` | Override badge text |
| `color` | `string` | agent brand color | Badge background |
| `textColor` | `string` | agent text color | Badge foreground |
| `showIcon` | `boolean` | `true` | Show or hide the icon |
| `showLabel` | `boolean` | `true` | Show or hide the text label |
| `iconVariant` | `'color' \| 'mono'` | `'mono'` | Icon render mode |

## URL builder helpers

Standalone helpers for building file/folder/thread deep links — no React or `OpenOptions` needed.

### `buildCursorFileUrl(path, line?, col?)`

```ts
import { buildCursorFileUrl } from 'open-in-agent';

buildCursorFileUrl('/home/user/project/src/app.ts', 42, 10);
// → "cursor://file//home/user/project/src/app.ts:42:10"

buildCursorFileUrl('/home/user/project/');
// → "cursor://file//home/user/project/"
```

Pass a path ending with `/` to open a folder. `line` and `col` are optional.

---

### `buildVSCodeFileUrl(path, line?, col?, scheme?)`

```ts
import { buildVSCodeFileUrl } from 'open-in-agent';

buildVSCodeFileUrl('/home/user/project/src/app.ts', 42);
// → "vscode://file//home/user/project/src/app.ts:42"

buildVSCodeFileUrl('/home/user/project/', undefined, undefined, 'vscode-insiders');
// → "vscode-insiders://file//home/user/project/"
```

`scheme` defaults to `'vscode'`. Pass `'vscode-insiders'` for the Insiders build.

---

### `buildCodexThreadUrl(uuid)`

```ts
import { buildCodexThreadUrl } from 'open-in-agent';

buildCodexThreadUrl('abc-123');
// → "codex://threads/abc-123"
```

Opens an existing Codex thread by UUID.

## Types

### `AgentId`

```ts
type AgentId =
  | 'claude-cli' | 'claude-vscode' | 'claude'
  | 'cursor' | 'codex' | 'windsurf' | 'jetbrains' | 'copilot' | 'bolt'
  | 'vscode' | 'vscode-insiders' | 'zed' | 'warp' | 'lmstudio' | 'kiro'
  | 'opencode' | 'agent';
```

### `BadgeAgentId`

```ts
type BadgeAgentId =
  | 'claude-cli' | 'claude-vscode' | 'claude'
  | 'cursor' | 'codex' | 'windsurf' | 'jetbrains' | 'bolt';
```

### `Theme`

```ts
type Theme = 'colorful' | 'mono' | 'inherit';
```

### `OpenOptions`

```ts
interface OpenOptions {
  prompt: string;
  payload?: Record<string, unknown>;
  callbackUrl?: string;
  cwd?: string;
}
```

### `AgentDefinition`

The shape of each entry in the `AGENTS` record.

```ts
interface AgentDefinition {
  id: AgentId;
  name: string;
  scheme: string; // URL target prefix, e.g. "claude-cli://open"
  installUrl: string;
  buildUrl: (options: OpenOptions) => string;
  supportsPromptUrl: boolean;
  isWebUrl?: boolean;
  isDraft?: boolean;
  color: string;
  textColor: string;
  icon: string;
  icons: {
    color: string;
    mono: string;
  };
}
```

## Constants

```ts
import {
  AGENTS,
  ALL_AGENT_IDS,
  BADGE_AGENT_IDS,
  DEFAULT_AGENT_ID,
  DEFAULT_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  getDefaultAgentLabel,
  getDefaultBadgeLabel,
} from 'open-in-agent';
```

| Export | Type | Description |
|--------|------|-------------|
| `AGENTS` | `Record<AgentId, AgentDefinition>` | Full definition for all 17 agents |
| `ALL_AGENT_IDS` | `AgentId[]` | All 17 agent IDs |
| `PROMPT_CAPABLE_AGENT_IDS` | `AgentId[]` | 8 agents that accept a prompt via URL |
| `BADGE_AGENT_IDS` | `BadgeAgentId[]` | Agents available through hosted/static badge mode |
| `DEFAULT_AGENT_ID` | `BadgeAgentId` | Default component target: `claude-cli` |
| `DEFAULT_AGENT_IDS` | `AgentId[]` | Recommended picker set (claude-cli, claude-vscode, claude, cursor, codex, windsurf, bolt) |
| `getDefaultAgentLabel` | `(agent: AgentId) => string` | Built-in button label, including Claude Code-specific labels |
| `getDefaultBadgeLabel` | `(agent: BadgeAgentId) => string` | Built-in hosted/static badge label |

## `getAgent(id)`

Looks up a single agent definition.

```ts
import { getAgent } from 'open-in-agent';

const def = getAgent('claude-cli');
console.log(def.name);   // "Claude Code (CLI)"
console.log(def.color);  // "#D97757"
```

## `/core` package

The `/core` export contains no React code and has zero runtime dependencies:

```ts
import { openInAgent, buildAgentUrl, getEffectivePrompt } from 'open-in-agent/core';
import {
  buildCursorFileUrl,
  buildVSCodeFileUrl,
  buildCodexThreadUrl,
} from 'open-in-agent/core';
```

Use this in vanilla JS, Node.js scripts, or non-React frameworks.
