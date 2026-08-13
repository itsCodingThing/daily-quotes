<!-- markdownlint-disable-file MD013 -->

# Admin notes

The admin area is for the project owner only (not documented for app users).

- Route: `/admin` — login at `/admin/login` (email + password via better-auth).
- Protected: `src/routes/admin/_auth/route.tsx` redirects to `/admin/login` when there is no session.
- Pages: dashboard (stats), quotes list/search/delete, add, edit (`/admin/quotes/add`, `/admin/quotes/:quoteId/edit`).
- Sidebar links: Dashboard, Quotes, Categories — note `/admin/categories` does not have a route yet.
- Test accounts can be created with `bun src/db/seed.ts` (`admin0@email.com` / `admin0@password0` through `admin4@email.com` / `admin4@password4`).
- Auth is better-auth: config in `src/lib/better-auth.ts`, Drizzle schema in `src/db/schema/auth.ts`. A server secret (`BETTER_AUTH_SECRET`/`AUTH_SECRET`) must be set on the Worker.
