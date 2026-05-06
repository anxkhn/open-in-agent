# open-in-agent worker

Cloudflare Worker that serves SVG badges and optional deep-link redirect pages for open-in-agent. It only exposes agents that can receive a prompt through the URL; clipboard-fallback agents are package-component only.

## Routes

| Route | Description |
|-------|-------------|
| `GET /badge/{agent}` | Returns an SVG badge image |
| `GET /badge/{agent}.svg` | Same, with explicit extension |
| `GET /open/{agent}?prompt=...` | Returns an HTML page that triggers the agent deep link |
| `GET /` | Redirects to docs |

Supported agents: `claude-cli`, `claude-vscode`, `claude`, `cursor`, `codex`, `windsurf`, `jetbrains`, `bolt`.

Badge query params: `label`, `color`, `textColor`, `showIcon`, `showLabel`, `icon`.
Icons are shown by default. Use `showIcon=false` or `icon=false` for text-only badges, `showLabel=false` for an icon-only badge, or `icon=color` to force the color SVG variant.
Open query params: `prompt` (required), `cwd` (optional). Badge snippets should link directly to the agent deep link unless you want the intermediate install/fallback page.

## Deploy

```bash
cd worker
pnpm install
pnpm run deploy
```

Requires a Cloudflare account. The free Workers plan includes 100,000 requests/day.

Set `DOCS_URL` in `wrangler.toml` or the Cloudflare dashboard. Until the docs site is published, point it at the GitHub repository.

## Local dev

```bash
pnpm dev
# → http://localhost:8787
```
