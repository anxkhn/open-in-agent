interface Env {
  DOCS_URL: string;
}

// ─── Agent metadata ───────────────────────────────────────────────────────────

type AgentId =
  | 'claude' | 'claude-cli' | 'claude-vscode'
  | 'cursor' | 'codex' | 'windsurf' | 'jetbrains' | 'copilot' | 'bolt'
  | 'vscode' | 'vscode-insiders' | 'zed' | 'warp' | 'lmstudio' | 'kiro'
  | 'opencode' | 'agent';

interface AgentMeta {
  name: string;
  color: string;
  textColor: string;
  buildUrl: (prompt: string, cwd?: string) => string;
  installUrl: string;
  supportsPrompt: boolean;
}

const AGENTS: Record<AgentId, AgentMeta> = {
  claude: {
    name: 'Claude',
    color: '#CC785C', textColor: '#fff',
    buildUrl: (p, cwd) => {
      const q = new URLSearchParams({ q: p });
      if (cwd) q.set('folder', cwd);
      return `claude://code/new?${q}`;
    },
    installUrl: 'https://claude.ai/download',
    supportsPrompt: true,
  },
  'claude-cli': {
    name: 'Claude Code',
    color: '#9B5E43', textColor: '#fff',
    buildUrl: (p, cwd) => {
      const q = new URLSearchParams({ q: p });
      if (cwd) q.set('cwd', cwd);
      return `claude-cli://open?${q}`;
    },
    installUrl: 'https://docs.anthropic.com/en/docs/claude-code/getting-started',
    supportsPrompt: true,
  },
  'claude-vscode': {
    name: 'Claude Code (VS Code)',
    color: '#007ACC', textColor: '#fff',
    buildUrl: (p) => `vscode://anthropic.claude-code/open?${new URLSearchParams({ prompt: p })}`,
    installUrl: 'https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code',
    supportsPrompt: true,
  },
  cursor: {
    name: 'Cursor',
    color: '#1A1A1A', textColor: '#fff',
    buildUrl: (p) => `cursor://anysphere.cursor-deeplink/prompt?${new URLSearchParams({ text: p })}`,
    installUrl: 'https://cursor.com/download',
    supportsPrompt: true,
  },
  codex: {
    name: 'Codex',
    color: '#0D0D0D', textColor: '#fff',
    buildUrl: (p, cwd) => {
      const q = new URLSearchParams({ prompt: p });
      if (cwd) q.set('path', cwd);
      return `codex://new?${q}`;
    },
    installUrl: 'https://openai.com/blog/openai-codex',
    supportsPrompt: true,
  },
  windsurf: {
    name: 'Windsurf',
    color: '#0BC6E3', textColor: '#000',
    buildUrl: (p, cwd) => {
      const q = new URLSearchParams({ prompt: p });
      if (cwd) q.set('folder', cwd);
      return `windsurf://cascade/newChat?${q}`;
    },
    installUrl: 'https://windsurf.com',
    supportsPrompt: true,
  },
  jetbrains: {
    name: 'JetBrains',
    color: '#FF318C', textColor: '#fff',
    buildUrl: (p, cwd) => {
      const q = new URLSearchParams({ prompt: p, mode: 'Write', newchat: '1' });
      if (cwd) q.set('project', cwd);
      return `jetbrains://idea/firebender/chat?${q}`;
    },
    installUrl: 'https://www.jetbrains.com/toolbox-app/',
    supportsPrompt: true,
  },
  copilot: {
    name: 'Copilot',
    color: '#24292F', textColor: '#fff',
    buildUrl: () => 'vscode://ms-promptu.promptu',
    installUrl: 'https://marketplace.visualstudio.com/items?itemName=ms-promptu.promptu',
    supportsPrompt: false,
  },
  bolt: {
    name: 'Bolt.new',
    color: '#7C3AED', textColor: '#fff',
    buildUrl: (p) => `https://bolt.new/?${new URLSearchParams({ prompt: p })}`,
    installUrl: 'https://bolt.new',
    supportsPrompt: true,
  },
  vscode: {
    name: 'VS Code',
    color: '#007ACC', textColor: '#fff',
    buildUrl: (_, cwd) => cwd ? `vscode://file/${cwd}/` : 'vscode://file/',
    installUrl: 'https://code.visualstudio.com/download',
    supportsPrompt: false,
  },
  'vscode-insiders': {
    name: 'VS Code Insiders',
    color: '#24A17B', textColor: '#fff',
    buildUrl: (_, cwd) => cwd ? `vscode-insiders://file/${cwd}/` : 'vscode-insiders://file/',
    installUrl: 'https://code.visualstudio.com/insiders/',
    supportsPrompt: false,
  },
  zed: {
    name: 'Zed',
    color: '#084CCF', textColor: '#fff',
    buildUrl: () => 'zed://settings',
    installUrl: 'https://zed.dev/download',
    supportsPrompt: false,
  },
  warp: {
    name: 'Warp',
    color: '#01A4FF', textColor: '#fff',
    buildUrl: (_, cwd) => cwd ? `warp://action/new_window?path=${encodeURIComponent(cwd)}` : 'warp://action/new_window',
    installUrl: 'https://www.warp.dev',
    supportsPrompt: false,
  },
  lmstudio: {
    name: 'LM Studio',
    color: '#6C3FC5', textColor: '#fff',
    buildUrl: () => 'lmstudio://',
    installUrl: 'https://lmstudio.ai',
    supportsPrompt: false,
  },
  kiro: {
    name: 'Kiro',
    color: '#FF9900', textColor: '#000',
    buildUrl: (_, cwd) => cwd ? `kiro://file/${cwd}/` : 'kiro://file/',
    installUrl: 'https://kiro.dev',
    supportsPrompt: false,
  },
  opencode: {
    name: 'OpenCode',
    color: '#6B4FBB', textColor: '#fff',
    buildUrl: (p) => `opencode://new?${new URLSearchParams({ prompt: p })}`,
    installUrl: 'https://opencode.ai',
    supportsPrompt: false,
  },
  agent: {
    name: 'Agent (Draft)',
    color: '#475569', textColor: '#fff',
    buildUrl: (p) => `agent://localhost/task?${new URLSearchParams({ prompt: p })}`,
    installUrl: 'https://datatracker.ietf.org/doc/draft-narvaneni-agent-uri/',
    supportsPrompt: true,
  },
};

// ─── Badge SVG ────────────────────────────────────────────────────────────────

// Character width approximation for Helvetica Neue 12px
// Measured averages: uppercase ~8px, lowercase ~6.5px, space ~3px
function textWidth(text: string): number {
  let w = 0;
  for (const ch of text) {
    if (ch === ' ') w += 3.5;
    else if (ch >= 'A' && ch <= 'Z') w += 7.8;
    else if (ch >= '0' && ch <= '9') w += 7;
    else w += 6.5;
  }
  return Math.ceil(w);
}

function buildBadgeSvg(label: string, color: string, textColor: string): string {
  const tw = textWidth(label);
  const width = tw + 24; // 12px padding each side
  const cx = Math.round(width / 2);
  const esc = label.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="28" role="img" aria-label="${esc}">
  <title>${esc}</title>
  <rect width="${width}" height="28" rx="4" fill="${color}"/>
  <text x="${cx}" y="19" text-anchor="middle" fill="${textColor}" font-family="Helvetica Neue,Helvetica,Arial,sans-serif" font-size="12" font-weight="600" letter-spacing="0.3">${esc}</text>
</svg>`;
}

// ─── Redirect page HTML ───────────────────────────────────────────────────────

function buildRedirectPage(agent: AgentMeta, deepLink: string, prompt: string): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const promptSnippet = prompt.length > 80 ? prompt.slice(0, 80) + '…' : prompt;
  const deepLinkEsc = esc(deepLink);

  // Windsurf textColor is dark so use it; everyone else is white
  const textOnBtn = agent.textColor === '#000' ? '#000' : '#fff';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Opening ${esc(agent.name)}…</title>
  <style>
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Helvetica,Arial,sans-serif;background:#f4f4f5;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:1rem}
    .card{background:#fff;border:1px solid #e4e4e7;border-radius:12px;padding:2rem;max-width:440px;width:100%;text-align:center;box-shadow:0 4px 16px rgba(0,0,0,.07)}
    h1{font-size:1.15rem;font-weight:700;margin-bottom:.5rem;color:#18181b}
    .prompt{font-size:.85rem;color:#71717a;background:#f4f4f5;border-radius:6px;padding:.5rem .75rem;margin:.75rem 0 1.25rem;text-align:left;line-height:1.5;word-break:break-word}
    .open-btn{display:inline-block;padding:.75rem 1.5rem;background:${agent.color};color:${textOnBtn};text-decoration:none;border-radius:6px;font-weight:600;font-size:.9rem;transition:opacity .15s}
    .open-btn:hover{opacity:.85}
    .hint{font-size:.8rem;color:#a1a1aa;margin-top:1rem}
    .install-link{font-size:.8rem;color:#71717a;margin-top:.5rem}
    .install-link a{color:#3b82f6;text-decoration:none}
  </style>
</head>
<body>
  <div class="card">
    <h1>Opening ${esc(agent.name)}</h1>
    <div class="prompt">${esc(promptSnippet)}</div>
    <a href="${deepLinkEsc}" class="open-btn">Open in ${esc(agent.name)}</a>
    <p class="hint">If ${esc(agent.name)} didn't open automatically, click the button above.</p>
    <p class="install-link">Don't have ${esc(agent.name)}? <a href="${esc(agent.installUrl)}" target="_blank" rel="noopener">Download it here</a></p>
  </div>
  <script>
    try { window.location.href = ${JSON.stringify(deepLink)}; } catch(_) {}
  </script>
</body>
</html>`;
}

// ─── Request handler ──────────────────────────────────────────────────────────

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const parts = url.pathname.replace(/^\//, '').split('/');
    const segment = parts[0];
    const rawAgent = parts[1]?.replace(/\.svg$/, '');
    const agentId = rawAgent as AgentId;
    const docsUrl = env.DOCS_URL ?? 'https://github.com/anaskhan/open-in-agent';

    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: cors });
    }

    if (request.method !== 'GET') {
      return new Response('Method Not Allowed', { status: 405 });
    }

    // GET /badge/{agent}  or  /badge/{agent}.svg
    if (segment === 'badge' && agentId && agentId in AGENTS) {
      const agent = AGENTS[agentId];
      const label = url.searchParams.get('label') ?? `Open in ${agent.name}`;
      const color = url.searchParams.get('color') ?? agent.color;
      const textColor = url.searchParams.get('textColor') ?? agent.textColor;
      const svg = buildBadgeSvg(label, color, textColor);
      return new Response(svg, {
        headers: {
          ...cors,
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        },
      });
    }

    // GET /open/{agent}?prompt=...&cwd=...
    if (segment === 'open' && agentId && agentId in AGENTS) {
      const agent = AGENTS[agentId];
      const prompt = url.searchParams.get('prompt') ?? '';
      const cwd = url.searchParams.get('cwd') ?? undefined;

      if (!prompt) {
        return Response.redirect(docsUrl, 302);
      }

      const deepLink = agent.buildUrl(prompt, cwd);
      const html = buildRedirectPage(agent, deepLink, prompt);
      return new Response(html, {
        headers: {
          ...cors,
          'Content-Type': 'text/html;charset=UTF-8',
          'Cache-Control': 'no-store',
        },
      });
    }

    // GET /  → redirect to docs
    if (url.pathname === '/') {
      return Response.redirect(docsUrl, 302);
    }

    return new Response('Not found', { status: 404 });
  },
};
