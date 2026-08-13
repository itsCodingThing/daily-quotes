<!-- markdownlint-disable-file MD013 -->

# Commands

## Install / dev / build

- `bun install`
- `bun --bun run dev` — dev server on port 3000
- `bun --bun run build`
- `bun --bun run preview`

## Verification

- `bun --bun run check` — Biome lint + format + organize-imports; the standard verification step (there is no test suite)
- `bun --bun run type` — `tsc`; separate from `check` and currently fails on stale code (see `AGENTS.md` → Current state). Trust `check`, not `type`.

## Route tree

- `bun --bun run tsr:gen` — `tsr generate`, regenerates `src/routeTree.gen.ts` after route changes. Don't edit that file by hand.

## Better-Auth

- `bunx auth@latest generate --config=src/lib/better-auth.ts --output=src/db/auth.ts` generates `src/auth.ts` after changes in auth config. Don't edit that file by hand.

## Shadcn

- Add components with `bunx shadcn@latest add <name>` (`.cursorrules`/README say `pnpm dlx`, but the package manager is Bun).
