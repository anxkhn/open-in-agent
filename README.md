# open-in-agent

An npm component library, vanilla JS utility, and hosted badge service for opening tasks directly in AI coding agents via deep links.

Use the React/Next component when you want the full product surface: all agents, multi-agent pickers, payloads, callback instructions, working-directory hints, and clipboard fallback. Use hosted badges when you need a compact README/static HTML button that links directly into prompt-capable agents.

```tsx
<OpenInAgent
  prompt="Reproduce the failing checkout flow locally, inspect src/checkout/session.ts, and ship the smallest safe fix."
  agents={['claude-cli', 'cursor', 'codex', 'windsurf']}
  theme="colorful"
/>
```

## Local Docs

```bash
pnpm install
pnpm docs:dev
# → http://localhost:5173
```

The docs include live demos for both integration modes: the full React/Next component with all 17 agents and clipboard fallback, plus the smaller static badge flow for prompt-link agents.

## Component vs badge

| Capability | React / npm component | Static badge |
|------------|------------------------|--------------|
| Supported agents | All 17 | Prompt-link agents only |
| Default target | Claude Code | Claude Code |
| Multi-agent picker | Yes | No |
| Clipboard fallback | Yes | No |
| Payload JSON + callback URL | Yes | No |
| Show/hide logo and custom label | Yes | Yes |
| Theme inheritance | Yes | No |
| Custom badge color | Via CSS/theme | Yes |

See the full comparison in the docs at `/comparison`.

## Where to use it

| Surface | Use it for | Best mode |
|---------|------------|-----------|
| GitHub README | "Open this repo in Claude Code and run the setup" | Badge |
| Framework docs | Launch an example app with the right install/run steps | Badge or component |
| CI dashboard | Reproduce a failed job locally with logs and commit SHA | Component |
| Error tracking page | Send stack trace, release, route, and user-impact context | Component |
| Internal admin tools | Open a support escalation with account, feature flag, and logs | Component |
| Design system docs | Start a migration for a deprecated component or token | Component |
| Changelog / release notes | Ask an agent to apply the migration guide to the current repo | Badge |

## Embed anywhere (no install)

If you just want a badge in a README or a link in plain HTML, use the hosted service at `https://open-in-agent.anaskhaaan-28.workers.dev`. No npm, no React. Badges only support agents that can receive the prompt through the link itself, because a static image/link cannot copy to the system clipboard.

**GitHub README badge:**

```markdown
[![Open in Claude Code](https://open-in-agent.anaskhaaan-28.workers.dev/badge/claude-cli)](claude-cli://open?q=YOUR%20PROMPT%20HERE)
```

[![Open in Claude Code](https://open-in-agent.anaskhaaan-28.workers.dev/badge/claude-cli)](claude-cli://open?q=YOUR%20PROMPT%20HERE)

The badge image is hosted by the worker, but the link target should usually be the agent deep link directly. Use the worker `/open/{agent}` route only when you specifically want an intermediate browser page with an install link.

**HTML:**

```html
<a href="claude-cli://open?q=Install%20dependencies%2C%20run%20the%20example%20app%2C%20and%20fix%20any%20setup%20issues">
  <img src="https://open-in-agent.anaskhaaan-28.workers.dev/badge/claude-cli" alt="Open in Claude Code" />
</a>
```

**Badge options** (query params on `/badge/{agent}`):

| Param | Default | Description |
|-------|---------|-------------|
| `label` | `Open in {Name}` | Override badge text |
| `color` | agent brand color | Badge background (any CSS hex) |
| `textColor` | agent text color | Badge text color |
| `showIcon` | `true` | Set to `false` to hide the icon |
| `showLabel` | `true` | Set to `false` for an icon-only badge |
| `icon` | `mono` | `mono`, `color`, or `false` |

Badges include the agent icon by default. Use `/badge/claude-cli?showIcon=false` for a text-only badge, or `/badge/claude-cli?icon=color` for the color icon variant.

**NPM badge helper:**

```ts
import { buildAgentBadgeSvg } from 'open-in-agent/badge';

const svg = buildAgentBadgeSvg('claude-cli', {
  showIcon: false,
});
```

**Badge agents** — replace `claude-cli` with any prompt-link badge agent:
`claude-cli`, `claude-vscode`, `claude`, `cursor`, `codex`, `windsurf`, `jetbrains`, `bolt`

**Optional open endpoint** — `GET /open/{agent}?prompt=...&cwd=...`

Returns an HTML page that immediately fires the deep link and shows a download link. `cwd` is forwarded to agents that support a working directory parameter. This is useful for sites that want a fallback page; static badge snippets should prefer direct deep links.

---

## Install

```bash
npm install open-in-agent
# pnpm add open-in-agent
# yarn add open-in-agent
```

React 18+ is a peer dependency for the component. The `./core` export is framework-agnostic.

## Usage

### React

```tsx
import { OpenInAgent } from 'open-in-agent';

// Single agent — plain button
<OpenInAgent
  prompt="Set up this repo locally, run the test suite, and fix any setup or dependency issues you hit."
  agent="claude-cli"
/>

// Multi-agent — split button, click left to open first agent, click chevron to pick
<OpenInAgent
  prompt="Investigate the failing GitHub Actions job. Reproduce it locally, identify the root cause, and make the smallest safe fix."
  agents={['claude-cli', 'cursor', 'codex', 'windsurf']}
  theme="colorful"
/>

// Default — Claude Code, no props required beyond the prompt
<OpenInAgent prompt="Review the current diff for accessibility regressions and patch the highest-impact issues." />

// Pass structured context + a result callback
<OpenInAgent
  prompt="Investigate this production error and prepare a fix with regression coverage."
  payload={{
    issue: 'SENTRY-9281',
    route: '/checkout',
    release: '2026.05.07-4',
    stack: 'TypeError: session.user is undefined',
  }}
  callbackUrl="https://myapp.com/api/agent-results/sentry-9281"
  agent="claude-cli"
/>
```

### Vanilla JS

```ts
import { openInAgent, buildAgentUrl } from 'open-in-agent/core';

// Navigate to the agent (copies prompt to clipboard for non-URL agents)
const { url, copied } = await openInAgent('claude-cli', {
  prompt: 'Open this monorepo, install dependencies, run pnpm test, and fix the first failing package.',
  cwd: '/home/user/myproject',
});

// Just get the URL without navigating
const url = buildAgentUrl('cursor', {
  prompt: 'Review the current branch for risky auth changes before merge.',
});
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `prompt` | `string` | required | Natural language task description |
| `agent` | `AgentId` | `DEFAULT_AGENT_ID` (`claude-cli`) | Single agent — plain button |
| `agents` | `AgentId[]` | — | Multi-agent split button |
| `theme` | `'colorful' \| 'mono' \| 'inherit'` | `'colorful'` | Visual style |
| `label` | `string` | `"Open in <Name>"` | Override button text |
| `showIcon` | `boolean` | `true` | Show/hide agent icon |
| `payload` | `Record<string, unknown>` | — | Structured context; appended to the prompt as a JSON block |
| `callbackUrl` | `string` | — | URL the agent should POST results to; appended as an instruction |
| `cwd` | `string` | — | Working directory; forwarded where the scheme supports it |
| `className` | `string` | — | CSS class on the root element |
| `style` | `CSSProperties` | — | Inline style on the root element |
| `onOpen` | `(agent, url, copied) => void` | — | Called after the link is triggered |

## Themes

| Theme | Description |
|-------|-------------|
| `colorful` | Minimal neutral button with each agent's color logo. |
| `mono` | Black background, monospace font, no brand colors. |
| `inherit` | Inherits font, size, and color from the parent. Only adds a border. |

## Agents

17 agents are included. 8 pass the prompt reliably via URL; the rest fall back to copying the prompt to the clipboard.

| Agent | ID | Prompt via URL | URL scheme |
|-------|----|---------------|------------|
| Claude Code (CLI) | `claude-cli` | Yes | `claude-cli://open?q=` |
| Claude Code (VS Code) | `claude-vscode` | Yes | `vscode://anthropic.claude-code/open?prompt=` |
| Claude (Desktop) | `claude` | Yes | `claude://claude.ai/new?q=` |
| Cursor | `cursor` | Yes | `cursor://anysphere.cursor-deeplink/prompt?text=` |
| Codex | `codex` | Yes† | `codex://new?prompt=` |
| Windsurf | `windsurf` | Yes | `windsurf://cascade/newChat?prompt=` |
| JetBrains (Firebender) | `jetbrains` | Yes | `jetbrains://idea/firebender/chat?prompt=` |
| Bolt.new | `bolt` | Yes (web tab) | `https://bolt.new/?prompt=` |
| GitHub Copilot (Promptu) | `copilot` | No — clipboard | `vscode://ms-promptu.promptu` |
| VS Code | `vscode` | No — clipboard | `vscode://file/<cwd>` |
| VS Code Insiders | `vscode-insiders` | No — clipboard | `vscode-insiders://file/<cwd>` |
| Zed | `zed` | No — clipboard | `zed://settings` |
| Warp | `warp` | No — clipboard | `warp://action/new_window?path=` |
| LM Studio | `lmstudio` | No — clipboard | `lmstudio://` |
| AWS Kiro | `kiro` | No — clipboard | `kiro://file/` |
| OpenCode | `opencode` | No — clipboard | `opencode://` |
| Agent (IETF Draft) | `agent` | Draft / clipboard ‡ | `agent://localhost/task` |

**Notes:**
- All agents require the app to be installed locally (except `bolt` which opens a web tab).
- Deep links pre-fill the prompt but never auto-submit — the user always confirms.
- `claude-cli`, `codex`, and `windsurf` accept a `cwd` parameter to set the working directory.
- `windsurf`: `autoRun` is a known broken parameter — the prompt is pre-filled but the user must still press Enter.
- `jetbrains`: requires [Firebender plugin](https://docs.firebender.com) + JetBrains Toolbox.
- `copilot`: requires the [Promptu extension](https://github.com/microsoft/promptu); free-form prompts use the clipboard fallback.
- `kiro`: URI handlers are broken as of Jan 2026 ([issue #4871](https://github.com/kirodotdev/Kiro/issues/4871)).
- `opencode`: URL scheme not yet implemented ([feature request](https://github.com/sst/opencode/issues/6232)).
- † `codex`: format is correct (`prompt=` is the documented parameter). On Windows, the URI handler may not be registered on some installs ([issue #14686](https://github.com/openai/codex/issues/14686), open as of March 2026); works correctly on macOS.
- ‡ `agent`: IETF draft standard, no tools implement it yet — see below.

## Use cases

**README or docs: one-click local setup**

```tsx
<OpenInAgent
  prompt="Set up this example locally. Install dependencies, create any required .env files from examples, run the app, and fix setup drift in the docs."
  agent="claude-cli"
/>
```

**CI failure: reproduce from build metadata**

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
/>
```

**Production error: send issue context**

```tsx
<OpenInAgent
  prompt="Investigate this Sentry issue, add a regression test, and patch the smallest affected surface."
  payload={{
    issue: 'SENTRY-9281',
    file: 'src/checkout/session.ts',
    line: 47,
    error: 'TypeError: session.user is undefined',
  }}
  agent="claude-cli"
/>
```

**Migration assistant: design system or framework docs**

```tsx
<OpenInAgent
  prompt="Migrate usages of <OldButton> to <Button variant='primary'>. Update imports, preserve behavior, and run affected tests."
  agents={['claude-cli', 'claude-vscode', 'cursor']}
  label="Migrate button API"
/>
```

**Support escalation: open with structured customer context**

```tsx
<OpenInAgent
  prompt="Reproduce this customer issue locally, inspect feature flags and account state, and propose a fix or a clear next diagnostic."
  payload={{
    accountId: 'acct_123',
    plan: 'enterprise',
    flags: ['new-checkout', 'tax-v2'],
    ticket: 'SUP-4812',
  }}
  agent="claude-cli"
  callbackUrl="https://myapp.com/api/support/SUP-4812/agent-result"
  label="Investigate ticket"
/>
```

## Core API

```ts
import {
  buildAgentUrl,
  openInAgent,
  getEffectivePrompt,
  AGENTS,
  ALL_AGENT_IDS,
  BADGE_AGENT_IDS,
  DEFAULT_AGENT_ID,
  DEFAULT_AGENT_IDS,
  PROMPT_CAPABLE_AGENT_IDS,
  getDefaultAgentLabel,
  getDefaultBadgeLabel,
} from 'open-in-agent/core';
```

| Export | Description |
|--------|-------------|
| `buildAgentUrl(agent, options)` | Returns the URL without navigating |
| `openInAgent(agent, options)` | Navigates + copies to clipboard when needed; returns `{ url, copied }` |
| `getEffectivePrompt(options)` | Returns the full prompt string (with payload + callbackUrl appended) |
| `AGENTS` | Map of all `AgentDefinition` objects |
| `ALL_AGENT_IDS` | All 17 agent IDs |
| `DEFAULT_AGENT_ID` | Default single-agent target: `claude-cli` |
| `DEFAULT_AGENT_IDS` | Recommended set for opt-in multi-agent pickers |
| `PROMPT_CAPABLE_AGENT_IDS` | Agents confirmed to pass the prompt via URL |
| `BADGE_AGENT_IDS` | Agents supported by static badge SVGs |
| `getDefaultAgentLabel(agent)` | Returns the built-in button label, including Claude Code-specific names |
| `getDefaultBadgeLabel(agent)` | Returns the built-in static badge label |

### `AgentDefinition` shape

```ts
interface AgentDefinition {
  id: AgentId;
  name: string;
  scheme: string;           // URL target prefix, e.g. "claude-cli://open"
  installUrl: string;
  buildUrl: (options: OpenOptions) => string;
  supportsPromptUrl: boolean;
  isWebUrl?: boolean;       // true for bolt.new — opens in new tab
  isDraft?: boolean;        // true for agent:// — no implementations yet
  color: string;            // brand hex color
  textColor: string;        // contrasting foreground color
  icon: string;             // raw SVG string
  icons: {
    color: string;          // color/default SVG
    mono: string;           // currentColor SVG
  };
}
```

## `agent://` — IETF draft standard

The `agent` ID targets the `agent://` URI scheme defined in IETF Internet-Draft [`draft-narvaneni-agent-uri`](https://datatracker.ietf.org/doc/draft-narvaneni-agent-uri/). **Revision 03 is currently active until October 2026.** It is an individual submission with zero working group adoption and no RFC — no tools implement this scheme yet.

The draft proposes a layered URI framework for addressing network-accessible AI agent services:

```
agent:[+<protocol>]://<authority>/<path>[?<query>][#<fragment>]
```

This package currently builds `agent://localhost/task` and treats it as clipboard fallback because no tools implement the draft prompt transport yet. The exact path and parameters will be determined by whatever tools eventually adopt the standard. When implementations appear, this package will be updated to match.

The `isDraft: true` flag on the definition lets you detect this agent in your own UI if you want to render a "coming soon" badge or tooltip:

```ts
import { AGENTS } from 'open-in-agent/core';
if (AGENTS['agent'].isDraft) {
  // show a "proposed standard" indicator
}
```

## A note on `agents://`

The `agents://` URI scheme used by [xurl](https://github.com/Xuanwo/xurl) is an unrelated local CLI convention for reading and writing AI agent conversation history on disk. It uses `agents://` (plural); the IETF draft above uses `agent://` (singular). The two share no authors, no registry, and no design relationship.

## License

MIT — see [LICENSE](./LICENSE).
