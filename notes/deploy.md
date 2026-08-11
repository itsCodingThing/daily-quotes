<!-- markdownlint-disable-file MD013 -->

# Deployment (Cloudflare Workers)

- `bun --bun run deploy` — `build` then `wrangler deploy`; publishes to Cloudflare Workers.
- The app runs on Workers via `@cloudflare/vite-plugin` (`vite.config.ts` `cloudflare({ viteEnvironment: { name: "ssr" } })`) and the `wrangler.jsonc` config.
- D1 binding is `db1`; migrations in `drizzle/` are applied by wrangler on deploy. To apply them yourself see `notes/db.md`.
- Runtime env vars (`GITHUB_TOKEN`, `ADMIN_PASSWORD`, `AUTH_SECRET`) must be configured on the Worker (wrangler `secret put` or dashboard) — see `notes/env.md`.
