# open-in-agent worker

Cloudflare Worker that serves SVG badges and deep-link redirect pages for the hosted `open-in-agent.dev` service.

## Routes

| Route | Description |
|-------|-------------|
| `GET /badge/{agent}` | Returns an SVG badge image |
| `GET /badge/{agent}.svg` | Same, with explicit extension |
| `GET /open/{agent}?prompt=...` | Returns an HTML page that triggers the agent deep link |
| `GET /` | Redirects to docs |

Badge query params: `label`, `color`, `textColor`.
Open query params: `prompt` (required), `cwd` (optional).

## Deploy

```bash
cd worker
pnpm install
pnpm run deploy
```

Requires a Cloudflare account. The free Workers plan includes 100,000 requests/day.

Set `DOCS_URL` in `wrangler.toml` (or via the Cloudflare dashboard) to point to your docs site.

## Local dev

```bash
pnpm dev
# → http://localhost:8787
```
