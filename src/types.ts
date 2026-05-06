export type AgentId =
  // Claude family
  | 'claude-cli'       // Claude Code CLI — claude-cli://open?q=
  | 'claude-vscode'    // Claude Code VS Code extension — vscode://anthropic.claude-code/open?prompt=
  | 'claude'           // Claude Desktop app — claude://claude.ai/new?q=
  // Other AI IDEs / apps
  | 'cursor'           // Cursor IDE — cursor://anysphere.cursor-deeplink/prompt?text=
  | 'codex'            // OpenAI Codex desktop app — codex://new?prompt=
  | 'windsurf'         // Windsurf (Codeium) — windsurf://cascade/newChat?prompt=
  | 'jetbrains'        // JetBrains IDEs via Firebender plugin — jetbrains://idea/firebender/chat?prompt=
  | 'copilot'          // GitHub Copilot via Promptu VS Code ext — vscode://ms-promptu.promptu
  | 'bolt'             // Bolt.new web IDE — https://bolt.new/?prompt= (web URL)
  // Editors / terminals (no prompt support via URL)
  | 'vscode'           // VS Code — vscode://file/
  | 'vscode-insiders'  // VS Code Insiders — vscode-insiders://file/
  | 'zed'              // Zed editor — zed://settings
  | 'warp'             // Warp terminal — warp://action/new_window?path=
  | 'lmstudio'         // LM Studio — lmstudio://add_mcp (MCP install only)
  | 'kiro'             // AWS Kiro (VS Code fork, URI handler broken as of Jan 2026)
  | 'opencode'         // OpenCode — opencode:// (not yet implemented)
  // IETF draft standard (no implementations yet)
  | 'agent';           // IETF draft-narvaneni-agent-uri-03 — agent:// (expires Oct 2026)

export type BadgeAgentId =
  | 'claude-cli'
  | 'claude-vscode'
  | 'claude'
  | 'cursor'
  | 'codex'
  | 'windsurf'
  | 'jetbrains'
  | 'bolt';

export type Theme = 'colorful' | 'mono' | 'inherit';

export interface AgentIconSet {
  /** Full-color/default SVG variant. */
  color: string;
  /** Single-color SVG variant that follows currentColor. */
  mono: string;
}

export interface OpenOptions {
  /** Natural language prompt / task description */
  prompt: string;
  /** Structured context appended to the prompt as a JSON block */
  payload?: Record<string, unknown>;
  /** URL the agent should POST results to (appended as instruction in the prompt) */
  callbackUrl?: string;
  /** Working directory hint forwarded where the agent scheme supports it */
  cwd?: string;
}

export interface AgentDefinition {
  id: AgentId;
  name: string;
  /** URL target prefix, e.g. "claude-cli://open" or "vscode://anthropic.claude-code/open". */
  scheme: string;
  /** Official install or setup URL for redirect pages and docs. */
  installUrl: string;
  /** Build the deep-link (or web) URL for the given options */
  buildUrl: (options: OpenOptions) => string;
  /**
   * Whether this agent reliably receives the full prompt via URL.
   * When false, the prompt is copied to clipboard before opening.
   */
  supportsPromptUrl: boolean;
  /**
   * True for web-based agents (bolt.new, etc.).
   * These open in a new browser tab instead of triggering an OS deep link.
   */
  isWebUrl?: boolean;
  /**
   * True when the URL scheme follows a draft or proposed standard with no
   * confirmed implementations. Clicking will likely show an OS "no handler"
   * error until tools adopt the scheme.
   */
  isDraft?: boolean;
  /** Brand hex color */
  color: string;
  /** Foreground color that contrasts with `color` */
  textColor: string;
  /** Raw SVG string for the default color icon. */
  icon: string;
  /** Raw SVG strings for color and mono render modes. */
  icons: AgentIconSet;
}
