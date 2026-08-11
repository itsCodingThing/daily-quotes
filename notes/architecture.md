<!-- markdownlint-disable-file MD013 -->

# Architecture

## Stack

- TanStack Start (React 19, Vite, file-based routing) + Cloudflare Workers (`@cloudflare/vite-plugin`), run with Bun.
- Path alias: `@/*` → `src/*`.
- React Compiler is enabled via babel (`reactCompilerPreset` in `vite.config.ts`) — do not add manual `useMemo`/`useCallback`.

## Server vs client

- `src/server-fns/*` handlers run only on the server (the client gets RPC stubs).
- `src/lib/github.ts` reads env at module scope and `src/db/db.ts` imports `cloudflare:workers` — both are server-only. Never import `@/db` or `@/lib/github` from client components.
- `src/router.tsx` builds the router + a `QueryClient`; `src/routes/index.tsx` loads the quote as a deferred value rendered via `<Await>`.

## Admin area

- `src/routes/admin/`: `/admin/login`, `/admin/dashboard`, `/admin/quotes`, `/admin/quotes/add`.
- Login checks the password against `ADMIN_PASSWORD` and sets a cookie.
- Caveat: `verify` and `authMiddleware` in `src/server-fns/auth.ts` are stubs that always return authed — admin routes are not actually protected.

## Data

- Quotes come from a GitHub gist via `src/server-fns/quote.ts`; the public home route and the admin quotes list both read it.
- The D1 `quotes` table (`src/db/`) exists with migrations but is not yet wired into any route.
