# Agents

open-in-agent supports 17 agents across desktop apps, web IDEs, and an IETF draft scheme. Agents with **Prompt URL** pass your prompt directly via the deep link. Agents without it copy the prompt to clipboard and open the app.

## Prompt-capable agents

Eight agents accept the prompt directly in the URL — no clipboard involved.

<div class="agent-grid">

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#CC785C;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/claude-ai-icon.svg" alt="Claude" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">Claude</div>
      <span class="agent-scheme">claude://</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Claude Desktop app. Opens a new conversation with the prompt pre-filled. Supports <code>cwd</code> via <code>folder</code> param.</p>
  <p><strong>AgentId:</strong> <code>claude</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#9B5E43;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/anthropic_black.svg" alt="Claude Code CLI" width="24" height="24" style="filter:invert(1);display:block" />
    </div>
    <div>
      <div class="agent-name">Claude Code (CLI)</div>
      <span class="agent-scheme">claude-cli://</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Claude Code terminal agent. Supports <code>cwd</code> via <code>cwd</code> param. Max 5,000 characters.</p>
  <p><strong>AgentId:</strong> <code>claude-cli</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#007ACC;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/vscode.svg" alt="VS Code" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">Claude Code (VS Code)</div>
      <span class="agent-scheme">vscode://</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Requires the <code>anthropic.claude-code</code> VS Code extension (v1.98.0+).</p>
  <p><strong>AgentId:</strong> <code>claude-vscode</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#1A1A1A;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/cursor_light.svg" alt="Cursor" width="24" height="24" style="filter:invert(1);display:block" />
    </div>
    <div>
      <div class="agent-name">Cursor</div>
      <span class="agent-scheme">cursor://</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Opens Cursor with prompt via <code>cursor://anysphere.cursor-deeplink/prompt?text=</code>. Max 8,000 characters.</p>
  <p><strong>AgentId:</strong> <code>cursor</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#0D0D0D;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/openai.svg" alt="Codex" width="24" height="24" style="filter:invert(1);display:block" />
    </div>
    <div>
      <div class="agent-name">Codex</div>
      <span class="agent-scheme">codex://</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>OpenAI Codex desktop app. Supports <code>cwd</code> via <code>path</code> param. <a href="https://github.com/openai/codex/issues/14686">Known URI registration bug on Windows</a>.</p>
  <p><strong>AgentId:</strong> <code>codex</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#0BC6E3;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/windsurf-light.svg" alt="Windsurf" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">Windsurf</div>
      <span class="agent-scheme">windsurf://</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Windsurf (Codeium) Cascade panel. The <code>autoRun</code> param is broken — user must press Enter.</p>
  <p><strong>AgentId:</strong> <code>windsurf</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#1A1A1A;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/jetbrains.svg" alt="JetBrains" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">JetBrains</div>
      <span class="agent-scheme">jetbrains://</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <p>Any JetBrains IDE via the <a href="https://docs.firebender.com/integrations/deep-links">Firebender plugin</a>. Requires JetBrains Toolbox.</p>
  <p><strong>AgentId:</strong> <code>jetbrains</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#7C3AED;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/stackblitz.svg" alt="Bolt.new" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">Bolt.new</div>
      <span class="agent-scheme">https://</span>
    </div>
  </div>
  <span class="agent-badge prompt">Prompt URL</span>
  <span class="agent-badge web">Web</span>
  <p>StackBlitz Bolt.new. Opens in a new browser tab — not a local app. Prompt passed via <code>?prompt=</code>.</p>
  <p><strong>AgentId:</strong> <code>bolt</code></p>
</div>

</div>

## Clipboard agents

These agents open but don't accept a prompt via URL. The prompt is copied to clipboard automatically — just paste it.

<div class="agent-grid">

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#24292F;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/github_light.svg" alt="GitHub Copilot" width="24" height="24" style="filter:invert(1);display:block" />
    </div>
    <div>
      <div class="agent-name">Copilot (Promptu)</div>
      <span class="agent-scheme">vscode://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>GitHub Copilot via the <a href="https://github.com/microsoft/promptu">ms-promptu.promptu</a> VS Code extension. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>copilot</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#007ACC;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/vscode.svg" alt="VS Code" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">VS Code</div>
      <span class="agent-scheme">vscode://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>Opens the folder (via <code>cwd</code>) or just VS Code. No built-in prompt parameter. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>vscode</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#24A17B;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/vscode.svg" alt="VS Code Insiders" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">VS Code Insiders</div>
      <span class="agent-scheme">vscode-insiders://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>VS Code Insiders build. Same URL patterns as VS Code but with the <code>vscode-insiders://</code> scheme.</p>
  <p><strong>AgentId:</strong> <code>vscode-insiders</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#084CCF;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/zed-logo.svg" alt="Zed" width="24" height="24" style="filter:invert(1);display:block" />
    </div>
    <div>
      <div class="agent-name">Zed</div>
      <span class="agent-scheme">zed://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>Zed editor. Deep links only support settings/SSH/git — no prompt parameter. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>zed</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#000;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/warp.svg" alt="Warp" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">Warp</div>
      <span class="agent-scheme">warp://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>Warp terminal. Opens a new window at <code>cwd</code> if provided. No AI prompt passing. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>warp</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#6C3FC5;padding:4px;border-radius:6px">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="white" d="M12 3a7 7 0 0 0-7 7c0 2.4 1.2 4.5 3 5.7V19h8v-3.3A7 7 0 0 0 19 10a7 7 0 0 0-7-7zm-1 14v-1h2v1h-2zm-1.5-3A5 5 0 0 1 7 10a5 5 0 0 1 5-5 5 5 0 0 1 5 5 5 5 0 0 1-2.5 4.3V14h-5v-.7z"/></svg>
    </div>
    <div>
      <div class="agent-name">LM Studio</div>
      <span class="agent-scheme">lmstudio://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>LM Studio local model runner. The <code>lmstudio://</code> scheme only supports MCP server installs — no prompt parameter.</p>
  <p><strong>AgentId:</strong> <code>lmstudio</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#FF9900;padding:4px;border-radius:6px">
      <img src="https://svgl.app/library/aws_light.svg" alt="AWS Kiro" width="24" height="24" style="display:block" />
    </div>
    <div>
      <div class="agent-name">Kiro</div>
      <span class="agent-scheme">kiro://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>AWS Kiro IDE (VS Code fork). URI handlers are <a href="https://github.com/kirodotdev/Kiro/issues/4871">broken as of early 2026</a>. Prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>kiro</code></p>
</div>

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#6B4FBB;padding:4px;border-radius:6px">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="10" fill="none" stroke="white" stroke-width="1.5"/><path fill="white" d="M8 16.5 13 12 8 7.5l1.2-1.2 6.3 5.7-6.3 5.7L8 16.5zM13.5 15h4v1.8h-4V15z"/></svg>
    </div>
    <div>
      <div class="agent-name">OpenCode</div>
      <span class="agent-scheme">opencode://</span>
    </div>
  </div>
  <span class="agent-badge clipboard">Clipboard</span>
  <p>SST OpenCode terminal agent. URL scheme is not yet implemented — prompt copied to clipboard.</p>
  <p><strong>AgentId:</strong> <code>opencode</code></p>
</div>

</div>

## IETF draft {#ietf-draft}

<div class="agent-grid">

<div class="agent-card">
  <div class="agent-card-header">
    <div class="agent-icon" style="background:#475569;padding:4px;border-radius:6px">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path fill="white" d="M12 2 4 19h3l1.6-4h6.8L17 19h3L12 2zm0 5 2.3 5.5H9.7L12 7z"/></svg>
    </div>
    <div>
      <div class="agent-name">Agent (IETF Draft)</div>
      <span class="agent-scheme">agent://</span>
    </div>
  </div>
  <span class="agent-badge draft">Draft</span>
  <p>The <a href="https://datatracker.ietf.org/doc/draft-narvaneni-agent-uri/"><code>agent://</code> URI scheme</a> from <em>draft-narvaneni-agent-uri</em>. Revision 03 is active until October 2026. Individual submission — no working group, no RFC. No tools implement it yet.</p>
  <p><strong>AgentId:</strong> <code>agent</code></p>
</div>

</div>

## Agent collections

```ts
import {
  ALL_AGENT_IDS,          // all 17 agents
  PROMPT_CAPABLE_AGENT_IDS, // 8 agents that accept prompt via URL
  DEFAULT_AGENT_IDS,      // 6-agent picker default
} from 'open-in-agent';
```

| Constant | Agents |
|----------|--------|
| `ALL_AGENT_IDS` | All 17 |
| `PROMPT_CAPABLE_AGENT_IDS` | claude, claude-cli, claude-vscode, cursor, codex, windsurf, jetbrains, bolt |
| `DEFAULT_AGENT_IDS` | claude, claude-cli, cursor, codex, windsurf, bolt |
