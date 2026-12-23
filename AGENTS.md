# kash.sh — Remote Agent Handbook

This repository is the main landing site, reverse-proxy config (`scripts/Caddyfile.kash.sh`), shared authentication gate (`public/auth-gate.js`), owner analytics dashboard (`public/analytics/index.html`), and SEO/LLM metadata (`public/robots.txt`, `public/llms.txt`, `public/sitemap.xml`) for **https://kash.sh**.

## Ecosystem Repositories & Short URLs
| Repo | Short URL | Deployment Target on VM | Systemd Service |
| --- | --- | --- | --- |
| `skrangan/kash.sh` | `https://kash.sh/` | `/var/www/kash.sh/` + `/etc/caddy/Caddyfile` | `caddy` |
| `skrangan/stock-option-analyzer` | `https://kash.sh/stocks` | `/opt/stocks-analyzer/` (port `8001`) | `stocks-kash` |
| `skrangan/hukum2-the-sniper-protocol` | `https://kash.sh/hukum2` | `/var/www/kash.sh/hukum2/` + `/opt/hukum2/` (port `5001`) | `hukum2-api` |
| `skrangan/mortgage-calculator` | `https://kash.sh/mortgage` | `/var/www/kash.sh/mortgage/` | *(static)* |
| `skrangan/interval-timer` | `https://kash.sh/timer` | `/var/www/kash.sh/timer/` | *(static)* |
| `skrangan/breaking-bats` | `https://kash.sh/breaking-bats` | `/var/www/kash.sh/breaking-bats/` *(own Supabase auth)* | *(static)* |
| `novaguard-agent-sheriff` | `https://kash.sh/novaguard` | `308` redirect to GitHub | — |
| `crypto-arbitrage-analysis` | `https://kash.sh/crypto` | `308` redirect to GitHub | — |

## Infrastructure & Auto-Deploy
- **GCP Project:** `gen-lang-client-0012567072` · **Zone:** `us-west1-b` · **VM:** `kash-sh-vm` (`136.66.195.144`)
- **Spec:** Always Free `e2-micro` (**1 GB RAM**, `30 GB pd-standard`). **Never run Vite/TS builds on the VM.**
- **Database:** Self-hosted PostgreSQL 16 (`hukum2`, user `hukum2_user`) storing `profiles`, `level_progress`, `player_unlocks`, `site_events`, `password_reset_tokens`, `api_keys`, `api_audit_logs`.
- **Secrets:** Live ONLY in `/opt/hukum2/.env` on `kash-sh-vm` (shared by `hukum2-api` and `stocks-kash` via `EnvironmentFile`). Never commit secrets or `.env` files to Git.
- **Deployment:** **GitHub Actions auto-deploys on every `git push origin main`** via `.github/workflows/deploy.yml` in all 5 active repos (using pinned host key & dedicated deploy SSH key in GitHub Secrets).

## Stock Analyzer API v1 & MCP Server
- **REST Base:** `https://kash.sh/api/v1` · **OpenAPI 3.1 (public):** `https://kash.sh/api/v1/openapi.json`
- **MCP Endpoint (Streamable HTTP):** `https://kash.sh/mcp`
- **Tools:** `analyze_stock`, `stock_outlook`, `stock_earnings`, `options_expirations`, `options_summary`, `simulate_option`, `watchlist_scan`
- **Auth:** `Authorization: Bearer kash_live_...` (SHA-256 hashed in `public.api_keys`). Regular members: max 5 active keys, 60 req/min. Owner accounts (`saiskrangan@gmail.com`, `skrangan@ymail.com`): unlimited & rate-limit exempt.

## Product Rules (Always Preserve)
1. **Bio subtlety:** Full bio/CV/career details belong **only** inside the interactive terminal `bio` command (not in hero cards or page banners).
2. **Hero tone:** Keep `Hey, I'm Kasthuri Rangan` with the witty `*people call me Kash` superscript pill and **after-work tech gigs built for fun / hobby** framing.
3. **Humans-only copy:** Sign-up modals must clearly state accounts exist only to thwart robots and keep the free, ad-free, donation-free site humans-only.
4. **No Render:** Do not reintroduce `render.yaml`, `Procfile`, or Render hosting.
5. **Clean artifacts:** Always build cleanly without macOS `._*` AppleDouble files.
6. **SEO & LLM discoverability:** Keep `index.html` JSON-LD + `<noscript>`, `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, and `X-Robots-Tag: noindex, nofollow` on `/analytics/*` accurate.
