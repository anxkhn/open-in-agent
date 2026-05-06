export type AgentId =
  | 'claude' | 'claude-cli' | 'claude-vscode'
  | 'cursor' | 'codex' | 'windsurf' | 'jetbrains' | 'copilot' | 'bolt'
  | 'vscode' | 'vscode-insiders' | 'zed' | 'warp' | 'lmstudio' | 'kiro'
  | 'opencode' | 'agent';

export interface AgentDef {
  id: AgentId;
  name: string;
  color: string;
  textColor: string;
  scheme: string;
  supportsPrompt: boolean;
  isWebUrl?: boolean;
  isDraft?: boolean;
  installUrl: string;
  buildUrl: (prompt: string, cwd?: string) => string;
}

export const AGENTS: Record<AgentId, AgentDef> = {
  claude: {
    id: 'claude', name: 'Claude', color: '#CC785C', textColor: '#fff', scheme: 'claude',
    supportsPrompt: true,
    installUrl: 'https://claude.ai/download',
    buildUrl: (p, cwd) => { const q = new URLSearchParams({ q: p }); if (cwd) q.set('folder', cwd); return `claude://code/new?${q}`; },
  },
  'claude-cli': {
    id: 'claude-cli', name: 'Claude Code', color: '#9B5E43', textColor: '#fff', scheme: 'claude-cli',
    supportsPrompt: true,
    installUrl: 'https://docs.anthropic.com/en/docs/claude-code/getting-started',
    buildUrl: (p, cwd) => { const q = new URLSearchParams({ q: p }); if (cwd) q.set('cwd', cwd); return `claude-cli://open?${q}`; },
  },
  'claude-vscode': {
    id: 'claude-vscode', name: 'Claude Code (VS Code)', color: '#007ACC', textColor: '#fff', scheme: 'vscode',
    supportsPrompt: true,
    installUrl: 'https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code',
    buildUrl: (p) => `vscode://anthropic.claude-code/open?${new URLSearchParams({ prompt: p })}`,
  },
  cursor: {
    id: 'cursor', name: 'Cursor', color: '#1A1A1A', textColor: '#fff', scheme: 'cursor',
    supportsPrompt: true,
    installUrl: 'https://cursor.com/download',
    buildUrl: (p) => `cursor://anysphere.cursor-deeplink/prompt?${new URLSearchParams({ text: p })}`,
  },
  codex: {
    id: 'codex', name: 'Codex', color: '#0D0D0D', textColor: '#fff', scheme: 'codex',
    supportsPrompt: true,
    installUrl: 'https://openai.com/blog/openai-codex',
    buildUrl: (p, cwd) => { const q = new URLSearchParams({ prompt: p }); if (cwd) q.set('path', cwd); return `codex://new?${q}`; },
  },
  windsurf: {
    id: 'windsurf', name: 'Windsurf', color: '#0BC6E3', textColor: '#000', scheme: 'windsurf',
    supportsPrompt: true,
    installUrl: 'https://windsurf.com',
    buildUrl: (p, cwd) => { const q = new URLSearchParams({ prompt: p }); if (cwd) q.set('folder', cwd); return `windsurf://cascade/newChat?${q}`; },
  },
  jetbrains: {
    id: 'jetbrains', name: 'JetBrains', color: '#FF318C', textColor: '#fff', scheme: 'jetbrains',
    supportsPrompt: true,
    installUrl: 'https://www.jetbrains.com/toolbox-app/',
    buildUrl: (p, cwd) => { const q = new URLSearchParams({ prompt: p, mode: 'Write', newchat: '1' }); if (cwd) q.set('project', cwd); return `jetbrains://idea/firebender/chat?${q}`; },
  },
  copilot: {
    id: 'copilot', name: 'Copilot', color: '#24292F', textColor: '#fff', scheme: 'vscode',
    supportsPrompt: false,
    installUrl: 'https://marketplace.visualstudio.com/items?itemName=ms-promptu.promptu',
    buildUrl: () => 'vscode://ms-promptu.promptu',
  },
  bolt: {
    id: 'bolt', name: 'Bolt.new', color: '#7C3AED', textColor: '#fff', scheme: 'https',
    supportsPrompt: true, isWebUrl: true,
    installUrl: 'https://bolt.new',
    buildUrl: (p) => `https://bolt.new/?${new URLSearchParams({ prompt: p })}`,
  },
  vscode: {
    id: 'vscode', name: 'VS Code', color: '#007ACC', textColor: '#fff', scheme: 'vscode',
    supportsPrompt: false,
    installUrl: 'https://code.visualstudio.com/download',
    buildUrl: (_, cwd) => cwd ? `vscode://file/${cwd}/` : 'vscode://file/',
  },
  'vscode-insiders': {
    id: 'vscode-insiders', name: 'VS Code Insiders', color: '#24A17B', textColor: '#fff', scheme: 'vscode-insiders',
    supportsPrompt: false,
    installUrl: 'https://code.visualstudio.com/insiders/',
    buildUrl: (_, cwd) => cwd ? `vscode-insiders://file/${cwd}/` : 'vscode-insiders://file/',
  },
  zed: {
    id: 'zed', name: 'Zed', color: '#084CCF', textColor: '#fff', scheme: 'zed',
    supportsPrompt: false,
    installUrl: 'https://zed.dev/download',
    buildUrl: () => 'zed://settings',
  },
  warp: {
    id: 'warp', name: 'Warp', color: '#01A4FF', textColor: '#fff', scheme: 'warp',
    supportsPrompt: false,
    installUrl: 'https://www.warp.dev',
    buildUrl: (_, cwd) => cwd ? `warp://action/new_window?path=${encodeURIComponent(cwd)}` : 'warp://action/new_window',
  },
  lmstudio: {
    id: 'lmstudio', name: 'LM Studio', color: '#6C3FC5', textColor: '#fff', scheme: 'lmstudio',
    supportsPrompt: false,
    installUrl: 'https://lmstudio.ai',
    buildUrl: () => 'lmstudio://',
  },
  kiro: {
    id: 'kiro', name: 'Kiro', color: '#FF9900', textColor: '#000', scheme: 'kiro',
    supportsPrompt: false,
    installUrl: 'https://kiro.dev',
    buildUrl: (_, cwd) => cwd ? `kiro://file/${cwd}/` : 'kiro://file/',
  },
  opencode: {
    id: 'opencode', name: 'OpenCode', color: '#6B4FBB', textColor: '#fff', scheme: 'opencode',
    supportsPrompt: false,
    installUrl: 'https://opencode.ai',
    buildUrl: (p) => `opencode://new?${new URLSearchParams({ prompt: p })}`,
  },
  agent: {
    id: 'agent', name: 'Agent (Draft)', color: '#475569', textColor: '#fff', scheme: 'agent',
    supportsPrompt: true, isDraft: true,
    installUrl: 'https://datatracker.ietf.org/doc/draft-narvaneni-agent-uri/',
    buildUrl: (p) => `agent://localhost/task?${new URLSearchParams({ prompt: p })}`,
  },
};

export const ALL_AGENT_IDS = Object.keys(AGENTS) as AgentId[];

export const PROMPT_CAPABLE_IDS = ALL_AGENT_IDS.filter(id => AGENTS[id].supportsPrompt && !AGENTS[id].isDraft);

export const DEFAULT_AGENT_IDS: AgentId[] = ['claude', 'claude-cli', 'cursor', 'codex', 'windsurf', 'bolt'];
