# dinosys

A T3 Stack application built with Next.js 15, tRPC, Prisma, Clerk authentication, Tailwind CSS v4, and shadcn/ui.

## Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js (App Router) | 15.2.3 |
| Language | TypeScript | 5.8.2 |
| API | tRPC | 11.0.0 |
| Database | Prisma + PostgreSQL | 6.6.0 |
| Authentication | Clerk | 7.15.0 |
| Styling | Tailwind CSS | 4.0.15 |
| UI Components | shadcn/ui (base-nova) | 0.3.1 |
| State / Data Fetching | TanStack Query | 5.69.0 |
| Validation | Zod | 3.24.2 |
| Environment | @t3-oss/env-nextjs | 0.12.0 |
| React | React | 19.0.0 |

## Prerequisites

- **Node.js** ≥ 20 (npm 11.16.0 pinned via `packageManager`)
- **PostgreSQL** database instance (local or remote)
- **Clerk** account for authentication (publishable key + secret key)

## Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/Aaditshah11/dinosys.git
cd dinosys

# 2. Install dependencies (runs `prisma generate` via postinstall)
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env with your DATABASE_URL and Clerk credentials

# 4. Set up the database (creates and runs migrations)
npm run db:generate

# 5. Start the development server
npm run dev
```

The app will be available at `http://localhost:3000`.

## Environment Variables

Environment variables are validated at build time via [`src/env.js`](src/env.js) using Zod.

| Variable | Required | Validated by src/env.js | Description |
|----------|----------|------------------------|-------------|
| `DATABASE_URL` | Yes | Yes | PostgreSQL connection string (see `.env.example`) |
| `NODE_ENV` | No | Yes | `development` \| `test` \| `production` (default: `development`) |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Yes | **No** | Clerk publishable key for client-side |
| `CLERK_SECRET_KEY` | Yes | **No** | Clerk secret key for server-side |

**Setup:**

```bash
cp .env.example .env
# Edit .env with your values
```

**Required Clerk variables** (add to `.env` — **not validated at build time**):
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

Skip validation for Docker builds:
```bash
SKIP_ENV_VALIDATION=1 npm run build
```

## Database Workflow

The project uses **PostgreSQL** (`prisma/schema.prisma:10`). Prisma Client is generated to `../generated/prisma` (non-standard output path).

| Command | Description |
|---------|-------------|
| `npm run db:generate` | Create and apply a new migration (`prisma migrate dev`) |
| `npm run db:migrate` | Deploy pending migrations (`prisma migrate deploy`) |
| `npm run db:push` | Push schema changes without creating a migration (`prisma db push`) |
| `npm run db:studio` | Open Prisma Studio GUI (`prisma studio`) |

**Typical development flow:**
1. Edit `prisma/schema.prisma`
2. Run `npm run db:generate` (creates migration + applies it)
3. Commit the generated migration file in `prisma/migrations/` (created on first run)

**Note**: The database must be configured and accessible before running migration commands.

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack (`next dev --turbo`) |
| `npm run build` | Production build (`next build`) |
| `npm run start` | Start production server (`next start`) |
| `npm run preview` | Build + start for local preview |
| `npm run check` | **Run before commit** — lint + typecheck (`next lint && tsc --noEmit`) |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint with auto-fix |
| `npm run typecheck` | Run TypeScript compiler check (`tsc --noEmit`) |
| `npm run format:check` | Check formatting with Prettier |
| `npm run format:write` | Format code with Prettier |
| `npm run db:generate` | Create & apply migration (`prisma migrate dev`) |
| `npm run db:migrate` | Deploy migrations (`prisma migrate deploy`) |
| `npm run db:push` | Push schema (no migration) (`prisma db push`) |
| `npm run db:studio` | Open Prisma Studio |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Root page
│   ├── layout.tsx          # Root layout
│   ├── _components/
│   │   └── post.tsx        # Post component
│   ├── api/trpc/[trpc]/    # tRPC HTTP handler
│   │   └── route.ts
│   ├── dashboard/          # Protected dashboard page
│   ├── sign-in/            # Clerk sign-in (public)
│   ├── sign-up/            # Clerk sign-up (public)
│   └── sync-user/          # Clerk → DB user sync page
├── components/
│   └── ui/                 # shadcn/ui components (base-nova style)
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities (cn, highlighter, etc.)
├── server/
│   ├── api/
│   │   ├── routers/        # tRPC routers (post.ts)
│   │   ├── root.ts         # Root router composition
│   │   └── trpc.ts         # tRPC initialization, context, procedures
│   └── db.ts               # Prisma client singleton
├── styles/globals.css      # Tailwind v4 entry point
├── trpc/                   # tRPC client setup (React Query integration)
├── env.js                  # Environment validation (Zod + @t3-oss/env-nextjs)
└── middleware.ts           # Clerk route protection
```

## Architecture Overview

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Browser   │────▶│  Middleware │────▶│  Next.js    │────▶│  Prisma     │
│  (React 19) │     │   (Clerk)   │     │  App Router │     │  (PostgreSQL)│
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
       │                   │                   │                   │
       ▼                   ▼                   ▼                   ▼
  TanStack Query    Route Protection    tRPC API            User Model
  (React Query)     (all except         publicProcedure     (credits,
  client-side)      /sign-in,           + Zod validation    emailAddress,
                    /sign-up)                                imageUrl, etc.)
```

**Key flows:**

1. **Route Protection**: Clerk middleware (`src/middleware.ts`) protects all routes except `/sign-in*` and `/sign-up*`. This is **route-level** authentication.
2. **User Sync**: After sign-in, the user is redirected to `/sync-user` page which upserts a `User` record in PostgreSQL keyed by `emailAddress` (`src/app/sync-user/page.tsx`). This is a manual page redirect, not an automatic webhook.
3. **tRPC API**: Procedures use `publicProcedure` (unauthenticated) with Zod input validation. Context provides `db` (Prisma client). **tRPC procedures do not enforce authentication** — only route-level protection exists.
4. **Frontend**: React Server Components by default; client components marked `"use client"` when needed. TanStack Query for client-side data fetching.

## Validation & Quality

Run before every commit:

```bash
npm run check
```

This executes:
- `next lint` — ESLint with TypeScript rules (recommended + stylistic)
- `tsc --noEmit` — TypeScript type checking

Format code:

```bash
npm run format:write
```

**Note**: No Git hooks or CI enforce these checks automatically. No test framework is currently configured.

## ⚠️ Known Issues

- **Schema/router mismatch**: `src/server/api/routers/post.ts` references `ctx.db.post` but `prisma/schema.prisma` defines only the `User` model. This will cause runtime errors when the `post` router procedures are invoked. Add a `Post` model to the schema or remove the router before using the API.

## Documentation

| Topic | Location |
|-------|----------|
| Development workflow | `AGENTS.md` |
| API procedures | `src/server/api/routers/` |
| Database schema | `prisma/schema.prisma` |
| UI components | `src/components/ui/` |

## Deployment

No deployment configuration exists in this repository (no CI/CD, no `vercel.json`, no `Dockerfile`).

**Generic manual steps (untested):**
1. Configure environment variables on the target platform (including Clerk keys)
2. Run `npm run build` (requires valid `DATABASE_URL` and Clerk keys at runtime)
3. Run `npm run db:migrate` against the production database
4. Start with `npm run start`

---

*Generated from `create-t3-app` v7.40.0 — customized for dinosys.*