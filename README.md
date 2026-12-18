# fogapps.com

Static personal and independent engineering website for **Wh1isper**, hosted on Cloudflare Workers Static Assets at `https://fogapps.com`.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Bilingual (`en` / `zh`) with browser auto-detection, `?lang=en|zh` override, `localStorage` persistence, and manual toggle
- Cloudflare Workers Static Assets (`wrangler.jsonc`, static-only with no Worker runtime script)

## Requirements

- Node.js 24+
- pnpm 10.30.3 (pinned via `packageManager`)

## Local Development

```bash
pnpm install
pnpm dev
```

Preview the production bundle locally:

```bash
pnpm build
pnpm preview
```

## Verification

Run TypeScript type checking and production build:

```bash
pnpm verify
```

Or run individual checks:

```bash
pnpm typecheck
pnpm build
pnpm exec wrangler deploy --dry-run
```

## Deployment

Pushing to `main` (or triggering the workflow manually via `workflow_dispatch`) runs `.github/workflows/deploy.yml`, which executes `pnpm typecheck`, `pnpm build`, and `pnpm exec wrangler deploy` using repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
