# NovaERP — Setup

This is the foundation layer: authentication (Better Auth), the persistent app
shell (collapsible sidebar, sticky top bar, breadcrumbs, theme switching), and
protected routing. The full domain model (RBAC, Employees, Departments, etc.)
layers on top of this next.

All shadcn/ui components are **already generated** and included, so you don't
need to run `shadcn add` — just install and run.

## Quick start

```bash
# 1. Install dependencies (runs `prisma generate` automatically)
npm install

# 2. Configure environment
cp .env.example .env
#    then edit .env — set DATABASE_URL and a real BETTER_AUTH_SECRET
#    generate a secret with:  openssl rand -base64 32

# 3. Create the database schema
npm run db:migrate          # prisma migrate dev (name it e.g. init_auth)

# 4. Create your first user (no public sign-up — internal ERP)
npm run create-admin admin@novaerp.dev "StrongPass123!" "Admin"

# 5. Run
npm run dev                 # http://localhost:3000  →  /login
```

In development, the password-reset link is printed to the **server console**.
Wire a real email provider (Resend, SES, …) in `src/lib/auth.ts` for production.

## Scripts

| Script               | Purpose                                  |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Start the dev server                     |
| `npm run build`      | Production build                         |
| `npm run start`      | Run the production build                 |
| `npm run db:migrate` | Create/apply a migration (`migrate dev`) |
| `npm run db:push`    | Push schema without a migration          |
| `npm run db:studio`  | Open Prisma Studio                       |
| `npm run create-admin` | Create a user: `… <email> <pw> <name>` |

## Notes

- **Auth boundary** — `src/middleware.ts` only checks for a session cookie on the
  edge (no DB hit per navigation). The authoritative check is `getSession()` in
  the `(dashboard)` layout, which is also where RBAC will hook in next.
- **Theme** — `next-themes`, class strategy, persisted, respects system. Tokens
  are OKLCH in `src/app/globals.css`.
- **Better Auth** — pinned to 1.x. The client password-reset request method is
  `requestPasswordReset` in this version (older guides call it `forgetPassword`).
- **Prerequisite** — a running PostgreSQL instance reachable via `DATABASE_URL`.

See `README.md` for project structure and the build roadmap.
