# NovaERP

An enterprise resource planning application with a refined, restrained interface
inspired by modern SaaS products (Linear, Stripe, Vercel). This repository
currently contains the **authentication + application shell** foundation; the
domain modules build on top of it.

## Tech stack

- **Next.js** (App Router) + **React 19** + **TypeScript**
- **PostgreSQL** + **Prisma**
- **Better Auth** (email/password, sessions, password reset)
- **TailwindCSS v4** + **shadcn/ui** (New York)
- **TanStack Query**, **React Hook Form** + **Zod**
- **Framer Motion**, **Lucide**, **Sonner**, **next-themes**

## Getting started

See [`SETUP.md`](./SETUP.md). In short: `npm install`, configure `.env`,
`npm run db:migrate`, `npm run create-admin …`, `npm run dev`.

## What's implemented

- Email/password authentication with login, forgot-password, and reset-password
  flows.
- Optimistic edge middleware + an authoritative server-side session guard.
- Persistent collapsible sidebar, sticky top bar (breadcrumbs, search trigger,
  notifications, theme toggle, user menu), responsive mobile navigation.
- Light/dark/system theming with persistence.
- A dashboard landing that confirms the signed-in session.

## Project structure

```
src/
├─ app/
│  ├─ (auth)/            login · forgot-password · reset-password
│  ├─ (dashboard)/       session-guarded shell + dashboard
│  ├─ api/auth/[...all]/ Better Auth route handler
│  ├─ globals.css        Tailwind v4 + OKLCH tokens
│  └─ layout.tsx         root: fonts + providers
├─ components/
│  ├─ layout/            app-shell · sidebar · topbar · breadcrumbs · user-menu
│  ├─ ui/                shadcn primitives
│  ├─ providers.tsx      theme + TanStack Query + toaster
│  └─ theme-toggle.tsx
├─ config/nav.ts         sidebar items (+ permission keys for RBAC)
├─ lib/                  auth · auth-client · session · prisma · utils
└─ middleware.ts         optimistic edge auth gate
prisma/schema.prisma     Better Auth tables (auth slice)
scripts/create-admin.ts  bootstrap a user
```

## Roadmap

1. **Data model + RBAC** — Role / Permission / RolePermission / UserRole on top
   of `User`, plus Employee / Department / Designation / AuditLog / CompanySetting;
   the `can()` helper; seed with realistic roles and demo data.
2. **Employees + Departments** — CRUD with audit logging and soft delete flowing
   through the service layer.
3. **Reports**, **Audit Log viewer**, **Settings**.
4. **Cross-cutting UI** — command palette, 403/404/500 pages, empty/loading states.

## License

MIT
