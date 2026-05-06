import { AGENT_ICONS } from './icons';
import type { AgentDefinition, AgentId, BadgeAgentId, OpenOptions } from './types';

function buildPromptText(options: OpenOptions): string {
  let text = options.prompt;

  if (options.payload) {
    text +=
      '\n\n---\nContext:\n```json\n' +
      JSON.stringify(options.payload, null, 2) +
      '\n```';
  }

  if (options.callbackUrl) {
    text += '\n\nWhen the task is complete, POST the result to: ' + options.callbackUrl;
  }

  return text;
}

// ─── Agent definitions ────────────────────────────────────────────────────────

export const AGENTS: Record<AgentId, AgentDefinition> = {
  // ── Claude Desktop app ──────────────────────────────────────────────────────
  // Docs: https://support.claude.com/en/articles/14729294-open-claude-desktop-with-a-link
  // Regular Claude chat uses claude://claude.ai/new?q=. Claude Code inside
  // Claude Desktop uses claude://code/new, but Claude Code has separate IDs.
  claude: {
    id: 'claude',
    name: 'Claude',
    scheme: 'claude://claude.ai/new',
    installUrl: 'https://claude.ai/download',
    buildUrl: (options) => {
      const params = new URLSearchParams({ q: buildPromptText(options) });
      return `claude://claude.ai/new?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#D97757',
    textColor: '#ffffff',
    icon: AGENT_ICONS.claude.color,
    icons: AGENT_ICONS.claude,
  },

  // ── Claude Code CLI ──────────────────────────────────────────────────────────
  // Docs: https://code.claude.com/docs/en/deep-links
  // Param is `q` (not `prompt`). Max 5,000 characters. Not auto-submitted.
  'claude-cli': {
    id: 'claude-cli',
    name: 'Claude Code (CLI)',
    scheme: 'claude-cli://open',
    installUrl: 'https://code.claude.com/docs/en/setup',
    buildUrl: (options) => {
      const params = new URLSearchParams({ q: buildPromptText(options) });
      if (options.cwd) params.set('cwd', options.cwd);
      return `claude-cli://open?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#D97757',
    textColor: '#ffffff',
    icon: AGENT_ICONS["claude-cli"].color,
    icons: AGENT_ICONS["claude-cli"],
  },

  // ── Claude Code in VS Code ────────────────────────────────────────────────
  // Docs: https://code.claude.com/docs/en/vs-code
  // Requires the anthropic.claude-code VS Code extension (v1.98.0+)
  'claude-vscode': {
    id: 'claude-vscode',
    name: 'Claude Code (VS Code)',
    scheme: 'vscode://anthropic.claude-code/open',
    installUrl: 'https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      return `vscode://anthropic.claude-code/open?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#007ACC',
    textColor: '#ffffff',
    icon: AGENT_ICONS["claude-vscode"].color,
    icons: AGENT_ICONS["claude-vscode"],
  },

  // ── Cursor ─────────────────────────────────────────────────────────────────
  // Docs: https://cursor.com/docs/integrations/deeplinks
  // Prompt URL: cursor://anysphere.cursor-deeplink/prompt?text= (max 8,000 chars)
  // File URL:   cursor://file/<absolute-path>:<line>:<column>
  // Folder URL: cursor://file/<absolute-folder-path>/
  // This buildUrl uses the prompt route. For file/folder links use buildCursorFileUrl().
  cursor: {
    id: 'cursor',
    name: 'Cursor',
    scheme: 'cursor://anysphere.cursor-deeplink/prompt',
    installUrl: 'https://cursor.com/download',
    buildUrl: (options) => {
      const params = new URLSearchParams({ text: buildPromptText(options) });
      return `cursor://anysphere.cursor-deeplink/prompt?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#000000',
    textColor: '#ffffff',
    icon: AGENT_ICONS.cursor.color,
    icons: AGENT_ICONS.cursor,
  },

  // ── OpenAI Codex desktop app ──────────────────────────────────────────────
  // Official docs: https://developers.openai.com/codex/app/commands
  // Supported deeplinks:
  //   codex://new?prompt=<text>&path=<abs-dir>&originUrl=<git-remote>
  //   codex://threads/new   (alias for codex://new, same params)
  //   codex://threads/<uuid>
  //   codex://settings | codex://skills | codex://automations
  // prompt: sets initial composer text (not auto-submitted)
  // path: absolute local directory — becomes the active workspace
  // originUrl: matches workspace by Git remote URL; path takes precedence
  // Known issue on Windows: URI handler not registered on some installs
  // (github.com/openai/codex/issues/14686, open as of March 2026). macOS: works.
  codex: {
    id: 'codex',
    name: 'Codex',
    scheme: 'codex://new',
    installUrl: 'https://developers.openai.com/codex/',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      if (options.cwd) params.set('path', options.cwd);
      return `codex://new?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#000000',
    textColor: '#ffffff',
    icon: AGENT_ICONS.codex.color,
    icons: AGENT_ICONS.codex,
  },

  // ── Windsurf (Codeium) ────────────────────────────────────────────────────
  // Source: https://github.com/Exafunction/codeium/issues/283
  // autoRun is a known broken parameter — user must still press Enter.
  windsurf: {
    id: 'windsurf',
    name: 'Windsurf',
    scheme: 'windsurf://cascade/newChat',
    installUrl: 'https://windsurf.com/download',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      if (options.cwd) params.set('folder', options.cwd);
      return `windsurf://cascade/newChat?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#000000',
    textColor: '#ffffff',
    icon: AGENT_ICONS.windsurf.color,
    icons: AGENT_ICONS.windsurf,
  },

  // ── JetBrains IDEs via Firebender plugin ─────────────────────────────────
  // Docs: https://docs.firebender.com/integrations/deep-links
  // Requires JetBrains Toolbox + Firebender plugin. Uses `idea` toolTag for
  // IntelliJ IDEA. Other IDEs: pycharm, web-storm, goland, clion, rd, etc.
  jetbrains: {
    id: 'jetbrains',
    name: 'JetBrains',
    scheme: 'jetbrains://idea/firebender/chat',
    installUrl: 'https://www.jetbrains.com/toolbox-app/',
    buildUrl: (options) => {
      const params = new URLSearchParams({
        prompt: buildPromptText(options),
        mode: 'Write',
        newchat: '1',
      });
      if (options.cwd) params.set('project', options.cwd);
      return `jetbrains://idea/firebender/chat?${params.toString()}`;
    },
    supportsPromptUrl: true,
    color: '#000000',
    textColor: '#ffffff',
    icon: AGENT_ICONS.jetbrains.color,
    icons: AGENT_ICONS.jetbrains,
  },

  // ── GitHub Copilot via Promptu ────────────────────────────────────────────
  // Source: https://github.com/microsoft/promptu
  // Requires the ms-promptu.promptu VS Code extension.
  // `prompt` takes a file/URL location, not raw text — clipboard fallback used.
  copilot: {
    id: 'copilot',
    name: 'Copilot (Promptu)',
    scheme: 'vscode://ms-promptu.promptu',
    installUrl: 'https://marketplace.visualstudio.com/items?itemName=ms-promptu.promptu',
    buildUrl: (_options) => `vscode://ms-promptu.promptu`,
    supportsPromptUrl: false,
    color: '#24292F',
    textColor: '#ffffff',
    icon: AGENT_ICONS.copilot.color,
    icons: AGENT_ICONS.copilot,
  },

  // ── Bolt.new (StackBlitz) ─────────────────────────────────────────────────
  // Source: https://bolt.new/?prompt=<text>
  // Web URL — opens in a new browser tab, not a local desktop app.
  bolt: {
    id: 'bolt',
    name: 'Bolt.new',
    scheme: 'https://bolt.new',
    installUrl: 'https://bolt.new',
    buildUrl: (options) => {
      const params = new URLSearchParams({ prompt: buildPromptText(options) });
      return `https://bolt.new/?${params.toString()}`;
    },
    supportsPromptUrl: true,
    isWebUrl: true,
    color: '#000000',
    textColor: '#ffffff',
    icon: AGENT_ICONS.bolt.color,
    icons: AGENT_ICONS.bolt,
  },

  // ── VS Code ───────────────────────────────────────────────────────────────
  // File:   vscode://file/<absolute-path>:<line>:<column>
  // Folder: vscode://file/<absolute-folder-path>/   (trailing slash = open as folder)
  // No built-in prompt parameter — prompt is copied to clipboard.
  vscode: {
    id: 'vscode',
    name: 'VS Code',
    scheme: 'vscode://file',
    installUrl: 'https://code.visualstudio.com/download',
    buildUrl: (options) =>
      options.cwd ? `vscode://file/${options.cwd}/` : `vscode://file/`,
    supportsPromptUrl: false,
    color: '#007ACC',
    textColor: '#ffffff',
    icon: AGENT_ICONS.vscode.color,
    icons: AGENT_ICONS.vscode,
  },

  // ── VS Code Insiders ──────────────────────────────────────────────────────
  // Same URL patterns as VS Code with vscode-insiders:// scheme.
  'vscode-insiders': {
    id: 'vscode-insiders',
    name: 'VS Code Insiders',
    scheme: 'vscode-insiders://file',
    installUrl: 'https://code.visualstudio.com/insiders/',
    buildUrl: (options) =>
      options.cwd ? `vscode-insiders://file/${options.cwd}/` : `vscode-insiders://file/`,
    supportsPromptUrl: false,
    color: '#24A17B',
    textColor: '#ffffff',
    icon: AGENT_ICONS["vscode-insiders"].color,
    icons: AGENT_ICONS["vscode-insiders"],
  },

  // ── Zed ───────────────────────────────────────────────────────────────────
  // No prompt URL support. Deep links are for settings/SSH/git only.
  zed: {
    id: 'zed',
    name: 'Zed',
    scheme: 'zed://settings',
    installUrl: 'https://zed.dev/download',
    buildUrl: (_options) => `zed://settings`,
    supportsPromptUrl: false,
    color: '#1348DC',
    textColor: '#ffffff',
    icon: AGENT_ICONS.zed.color,
    icons: AGENT_ICONS.zed,
  },

  // ── Warp terminal ─────────────────────────────────────────────────────────
  // Docs: https://docs.warp.dev/terminal/more-features/uri-scheme
  // No AI prompt passing. Only working directory via `path=`.
  warp: {
    id: 'warp',
    name: 'Warp',
    scheme: 'warp://action/new_window',
    installUrl: 'https://www.warp.dev',
    buildUrl: (options) => {
      const params = new URLSearchParams();
      if (options.cwd) params.set('path', options.cwd);
      const qs = params.toString();
      return qs ? `warp://action/new_window?${qs}` : `warp://action/new_window`;
    },
    supportsPromptUrl: false,
    color: '#01A4FF',
    textColor: '#ffffff',
    icon: AGENT_ICONS.warp.color,
    icons: AGENT_ICONS.warp,
  },

  // ── LM Studio ─────────────────────────────────────────────────────────────
  // Docs: https://lmstudio.ai/docs/app/mcp/deeplink
  // lmstudio:// only supports MCP server installs. No prompt parameter.
  lmstudio: {
    id: 'lmstudio',
    name: 'LM Studio',
    scheme: 'lmstudio://',
    installUrl: 'https://lmstudio.ai/download',
    buildUrl: (_options) => `lmstudio://`,
    supportsPromptUrl: false,
    color: '#6C3FC5',
    textColor: '#ffffff',
    icon: AGENT_ICONS.lmstudio.color,
    icons: AGENT_ICONS.lmstudio,
  },

  // ── AWS Kiro ──────────────────────────────────────────────────────────────
  // VS Code fork by AWS (mid-2025). URI handlers are broken as of Jan 2026:
  // https://github.com/kirodotdev/Kiro/issues/4871
  kiro: {
    id: 'kiro',
    name: 'Kiro',
    scheme: 'kiro://file',
    installUrl: 'https://kiro.dev',
    buildUrl: (_options) => `kiro://file/`,
    supportsPromptUrl: false,
    color: '#FF9900',
    textColor: '#000000',
    icon: AGENT_ICONS.kiro.color,
    icons: AGENT_ICONS.kiro,
  },

  // ── OpenCode ──────────────────────────────────────────────────────────────
  // URL scheme not yet implemented (feature request, Tauri-based desktop app).
  // Source: https://github.com/sst/opencode/issues/6232
  opencode: {
    id: 'opencode',
    name: 'OpenCode',
    scheme: 'opencode://',
    installUrl: 'https://opencode.ai',
    buildUrl: (_options) => `opencode://`,
    supportsPromptUrl: false,
    color: '#6B4FBB',
    textColor: '#ffffff',
    icon: AGENT_ICONS.opencode.color,
    icons: AGENT_ICONS.opencode,
  },

  // ── IETF agent:// draft ───────────────────────────────────────────────────
  // Draft: https://datatracker.ietf.org/doc/draft-narvaneni-agent-uri/
  // Revision 03 is active until October 2026. Individual submission — no
  // working group, no RFC. No tools implement this scheme yet.
  // URL format follows the draft: agent://<authority>/<path>[?<query>]
  // Using agent://localhost/task as the local authority form.
  agent: {
    id: 'agent',
    name: 'Agent (IETF Draft)',
    scheme: 'agent://localhost/task',
    installUrl: 'https://datatracker.ietf.org/doc/draft-narvaneni-agent-uri/',
    buildUrl: (_options) => `agent://localhost/task`,
    supportsPromptUrl: false,
    isDraft: true,
    color: '#475569',
    textColor: '#ffffff',
    icon: AGENT_ICONS.agent.color,
    icons: AGENT_ICONS.agent,
  },
};

// ─── Agent collections ────────────────────────────────────────────────────────

/** All agent IDs, ordered by prompt-support capability then alphabetically. */
export const ALL_AGENT_IDS: AgentId[] = [
  'claude-cli',
  'claude-vscode',
  'claude',
  'cursor',
  'codex',
  'windsurf',
  'jetbrains',
  'bolt',
  'copilot',
  'vscode',
  'vscode-insiders',
  'zed',
  'warp',
  'lmstudio',
  'kiro',
  'opencode',
  'agent',
];

/** Agents confirmed to pass the prompt reliably via URL. */
export const PROMPT_CAPABLE_AGENT_IDS: AgentId[] = [
  'claude-cli',
  'claude-vscode',
  'claude',
  'cursor',
  'codex',
  'windsurf',
  'jetbrains',
  'bolt',
];

/** Agents that can be used by static badges: prompt/link only, no clipboard fallback. */
export const BADGE_AGENT_IDS: BadgeAgentId[] = [
  'claude-cli',
  'claude-vscode',
  'claude',
  'cursor',
  'codex',
  'windsurf',
  'jetbrains',
  'bolt',
];

/** Default agent for single-click component usage. */
export const DEFAULT_AGENT_ID: BadgeAgentId = 'claude-cli';

/** Sensible default set for a multi-agent picker, ordered by the default agent. */
export const DEFAULT_AGENT_IDS: AgentId[] = [
  'claude-cli',
  'claude-vscode',
  'claude',
  'cursor',
  'codex',
  'windsurf',
  'bolt',
];

export function getAgent(id: AgentId): AgentDefinition {
  return AGENTS[id];
}

export function buildPromptContent(options: OpenOptions): string {
  return buildPromptText(options);
}

export function getDefaultAgentLabel(agentId: AgentId): string {
  if (agentId === 'claude-cli') return 'Open in Claude Code';
  if (agentId === 'claude-vscode') return 'Open in Claude Code for VS Code';
  return `Open in ${AGENTS[agentId].name}`;
}

export function getDefaultBadgeLabel(agentId: BadgeAgentId): string {
  return getDefaultAgentLabel(agentId);
}

export function isBadgeAgentId(id: string): id is BadgeAgentId {
  return (BADGE_AGENT_IDS as readonly string[]).includes(id);
}
