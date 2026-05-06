# Component vs Badges

`open-in-agent` ships two integration modes with different capabilities.

| Capability | React / npm component | Static badge |
|------------|------------------------|--------------|
| Best for | React, Next, dashboards, docs apps, product UI | GitHub READMEs, Markdown, static HTML |
| Install required | `npm install open-in-agent` | No install |
| Agents supported | All 17 agents | Prompt-link agents only |
| Default target | Claude Code | Claude Code |
| Prompt deep link | Yes, where supported by the agent | Yes |
| Clipboard fallback | Yes | No |
| Multi-agent picker | Yes | No |
| Custom label | Yes | Yes |
| Show/hide logo | Yes | Yes |
| Theme inheritance | Yes | No |
| Badge/background color | Via component theme/CSS | Yes |
| Payload JSON | Yes | No |
| Callback URL instruction | Yes | No |
| Working directory | Yes, where supported | Yes, where supported by direct link |
| Web fallback page | Optional through your app | Optional through `/open/{agent}` |

## Badge-Safe Agents

Static badges can only point to agents that accept a custom prompt in the URL:

`claude-cli`, `claude-vscode`, `claude`, `cursor`, `codex`, `windsurf`, `jetbrains`, `bolt`

Clipboard-only targets such as VS Code, Zed, Warp, LM Studio, Kiro, OpenCode, and Promptu/Copilot are available in the component because JavaScript can copy the prompt before opening the app. A static badge cannot do that.

## Direct Link By Default

Badge snippets should use the Worker only for the SVG image:

```md
[![Open in Claude Code](https://open-in-agent.anaskhaaan-28.workers.dev/badge/claude-cli)](claude-cli://open?q=Fix%20the%20tests)
```

Use `https://open-in-agent.anaskhaaan-28.workers.dev/open/claude-cli?prompt=...` only when you want an intermediate browser page with an install link.
