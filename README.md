# SvelteKit + Better Auth tutorial: login, sessions and protected routes

The full code from the Elite Dev News video **SvelteKit Better Auth Tutorial – Login, Sessions & Protected Routes**.

Video: https://youtu.be/0VVTDnNlhlk

"Shelf Notes" is a tiny private notes app. People sign up and log in with email and password, and each person only ever
sees their own notes. It is built on the official `sv` scaffold (`npx sv add better-auth`) with
[SvelteKit 3](https://svelte.dev/docs/kit), [Better Auth](https://better-auth.com), Drizzle ORM and SQLite, and it is set up
the way you would run it for real: Better Auth answers `/api/auth/*` from `hooks.server.ts`, the same hook fills
`event.locals` with the user, a second hook guards every route in the `(app)` group (pages, form actions and `+server`
endpoints alike), each load and action also calls `requireLogin()`, sign-up and login run as form actions with the
`sveltekitCookies` plugin so the session cookie actually reaches the browser, and the form actions get their own rate
limit because Better Auth's built-in one only covers `/api/auth/*`.

New to SvelteKit? Start with our [SvelteKit 3 Full Course for Beginners](https://youtu.be/GDNoRDE4D_w).
Better Auth on a plain Node server: [Better Auth Tutorial with Hono + Node.js](https://youtu.be/L9Hf8JbQbec).

Tested with **Node.js 24**, @sveltejs/kit 3.5.2, svelte 5.61, vite 8.4.2, better-auth 1.7.30 (CLI `auth` 1.7.30),
drizzle-orm 0.45.4, drizzle-kit 0.31.11, better-sqlite3 13.2.0, @sveltejs/adapter-node 6.0.7.

## Run it

```bash
git clone https://github.com/Elite-Dev-News/sveltekit-better-auth-tutorial
cd sveltekit-better-auth-tutorial
npm ci
cp .env.example .env              # then put a secret in BETTER_AUTH_SECRET:  npx auth secret
npx drizzle-kit migrate           # creates local.db with user, session, account, verification and note
npm run dev                       # http://localhost:5173
```

Production build (rate limiting and SvelteKit's cross-site form check only switch on here):

```bash
npm run build
set -a && . ./.env && set +a
NODE_ENV=production ORIGIN=http://localhost:3000 PORT=3000 node build
```

`node build` does **not** set `NODE_ENV` for you. Without `NODE_ENV=production`, Better Auth's rate limiter stays off.
Behind a reverse proxy, make sure the proxy sends the client address in `X-Forwarded-For`; without it Better Auth logs a
warning and puts everyone in one shared rate-limit bucket.

Changed the auth config (plugins, extra fields)? Regenerate the auth tables, then make a migration:

```bash
npm run auth:schema               # rewrites src/lib/server/db/auth.schema.ts
npx drizzle-kit generate && npx drizzle-kit migrate
```

## What's where

| Topic in the video | Code |
| --- | --- |
| The hook: answer `/api/auth/*` and fill `locals` | [src/hooks.server.ts](src/hooks.server.ts) |
| The auth instance, secret, base URL, Kit 3 env | [src/lib/server/auth.ts](src/lib/server/auth.ts), [src/env.ts](src/env.ts), [.env.example](.env.example) |
| Typing `locals` so "maybe logged in" is visible | [src/app.d.ts](src/app.d.ts) |
| The four auth tables + our notes table | [src/lib/server/db/auth.schema.ts](src/lib/server/db/auth.schema.ts), [src/lib/server/db/schema.ts](src/lib/server/db/schema.ts), [drizzle/](drizzle) |
| Sign up and log in as form actions | [src/routes/signup](src/routes/signup), [src/routes/login](src/routes/login) |
| Why `sveltekitCookies` must be there (and last) | [src/lib/server/auth.ts](src/lib/server/auth.ts) |
| A layout guard doesn't protect actions or endpoints | demo: [examples/leaky-layout-guard](examples/leaky-layout-guard) (copy it to `src/routes/leaky` to try it) |
| The hook guard for the `(app)` group | [src/hooks.server.ts](src/hooks.server.ts) |
| `requireLogin()` in every load, action and endpoint | [src/lib/server/guard.ts](src/lib/server/guard.ts), [src/routes/(app)](src/routes/(app)) |
| Delete only your own notes | [src/routes/(app)/dashboard/+page.server.ts](src/routes/(app)/dashboard/+page.server.ts) |
| Sign out | [src/routes/(app)/dashboard/+page.server.ts](src/routes/(app)/dashboard/+page.server.ts) |
| Rate limiting the form actions | [src/lib/server/rate-limit.ts](src/lib/server/rate-limit.ts) |

The rate limiter in `src/lib/server/rate-limit.ts` keeps its counts in memory, so it is per process. If you run more than
one server, move the counts to Redis or your database.

## License

MIT
