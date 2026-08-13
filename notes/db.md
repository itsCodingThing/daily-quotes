<!-- markdownlint-disable-file MD013 -->

# Database (D1 + drizzle)

- D1 binding is `db1` (see `wrangler.jsonc`). `src/db/db.ts` exposes `db = drizzle(env.db1)`; schema in `src/db/schema.ts`.
- Migrations live in `drizzle/` and are applied by wrangler on deploy.

## Migrations

- Generate a migration: `bunx drizzle-kit generate`
- Apply to remote DB: `bunx drizzle-kit migrate` or `bunx wrangler d1 migrations apply <database_name> --remote`
- Apply to local DB: `bunx wrangler d1 migrations apply <database_name> --local`
- Needs `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_DATABASE_ID`, `CLOUDFLARE_D1_TOKEN` in the environment (see `notes/env.md`).

## Import / export

To import:

```sh
bunx wrangler d1 execute example-db --remote --file=users_export.sql
```

To export only D1 table schema:

```sh
bunx wrangler d1 export <database_name> --remote --table=<table_name> --output=./schema.sql --no-data
```

To export only D1 data:

```sh
bunx wrangler d1 export <database_name> --remote --output=./data.sql --no-schema
```

- Use `--local` instead of `--remote` to target the local DB.
