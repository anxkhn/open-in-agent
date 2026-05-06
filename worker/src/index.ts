import {
  AGENTS,
  BADGE_AGENT_IDS,
  buildPromptContent,
  isBadgeAgentId,
} from '../../src/agents';
import { buildAgentBadgeSvg, type AgentBadgeOptions } from '../../src/badge';
import type { BadgeAgentId, OpenOptions } from '../../src/types';

interface Env {
  DOCS_URL: string;
}

const badgeAgentList = BADGE_AGENT_IDS.join(', ');
type BadgeAgent = (typeof AGENTS)[BadgeAgentId];

function parseBoolean(value: string | null, defaultValue: boolean): boolean {
  if (value === null) return defaultValue;
  return !['0', 'false', 'no', 'off'].includes(value.toLowerCase());
}

function parseIconVariant(value: string | null): AgentBadgeOptions['iconVariant'] {
  return value === 'color' ? 'color' : 'mono';
}

function buildRedirectPage(agent: BadgeAgent, deepLink: string, prompt: string): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const promptSnippet = prompt.length > 80 ? prompt.slice(0, 80) + '…' : prompt;
  const deepLinkEsc = esc(deepLink);

  const textOnBtn = ['#000', '#000000'].includes(agent.textColor.toLowerCase()) ? '#000' : '#fff';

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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const parts = url.pathname.replace(/^\//, '').split('/');
    const segment = parts[0];
    const rawAgent = parts[1]?.replace(/\.svg$/, '');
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
    if (segment === 'badge' && rawAgent && isBadgeAgentId(rawAgent)) {
      const agentId = rawAgent;
      const label = url.searchParams.get('label') ?? undefined;
      const color = url.searchParams.get('color') ?? undefined;
      const textColor = url.searchParams.get('textColor') ?? undefined;
      const iconParam = url.searchParams.get('icon');
      const showIcon = parseBoolean(url.searchParams.get('showIcon') ?? iconParam, true);
      const showLabel = parseBoolean(url.searchParams.get('showLabel'), true);
      const iconVariant = parseIconVariant(iconParam);
      const svg = buildAgentBadgeSvg(agentId, {
        label,
        color,
        textColor,
        showIcon,
        showLabel,
        iconVariant,
      });
      return new Response(svg, {
        headers: {
          ...cors,
          'Content-Type': 'image/svg+xml',
          'Cache-Control': 'public, max-age=86400, s-maxage=86400',
        },
      });
    }

    if (segment === 'badge' && rawAgent) {
      return new Response(`Badges only support prompt-link agents: ${badgeAgentList}`, {
        status: 400,
        headers: {
          ...cors,
          'Content-Type': 'text/plain;charset=UTF-8',
        },
      });
    }

    // GET /open/{agent}?prompt=...&cwd=...
    if (segment === 'open' && rawAgent && isBadgeAgentId(rawAgent)) {
      const agentId = rawAgent;
      const agent = AGENTS[agentId];
      const prompt = url.searchParams.get('prompt') ?? '';
      const cwd = url.searchParams.get('cwd') ?? undefined;

      if (!prompt) {
        return Response.redirect(docsUrl, 302);
      }

      const options: OpenOptions = { prompt, cwd };
      const deepLink = agent.buildUrl(options);
      const html = buildRedirectPage(agent, deepLink, buildPromptContent(options));
      return new Response(html, {
        headers: {
          ...cors,
          'Content-Type': 'text/html;charset=UTF-8',
          'Cache-Control': 'no-store',
        },
      });
    }

    if (segment === 'open' && rawAgent) {
      return new Response(`Open badges cannot use clipboard-only agents. Supported agents: ${badgeAgentList}`, {
        status: 400,
        headers: {
          ...cors,
          'Content-Type': 'text/plain;charset=UTF-8',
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
