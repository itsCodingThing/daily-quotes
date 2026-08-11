<!-- markdownlint-disable-file MD013 -->

# Environment variables

`.env` is gitignored — copy/create one locally and configure the same vars on the deployed Worker (see `notes/deploy.md`).

## Runtime (validated by `retreiveEnv` in `src/lib/utils.ts`)

- `GITHUB_TOKEN` — GitHub gist fetch (`src/lib/github.ts`)
- `ADMIN_PASSWORD` — admin login (`src/server-fns/auth.ts`)
- `AUTH_SECRET` — required but not actually used yet

## drizzle-kit / migrations

- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_DATABASE_ID`
- `CLOUDFLARE_D1_TOKEN`
