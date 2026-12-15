# README.md Implementation Plan

## Goal
Replace the generic create-t3-app template README with a project-specific README for **dinosys** that accurately reflects the codebase.

## Verified Facts (from audit)
- Project name: `dinosys` (package.json)
- Stack: Next.js 15, tRPC 11, Prisma 6, Clerk, Tailwind v4, shadcn/ui, React 19, TanStack Query 5
- Database: PostgreSQL (schema.prisma), Prisma client output to `../generated/prisma`
- Auth: Clerk middleware protects all routes except `/sign-in*`, `/sign-up*`
- User sync: `src/app/sync-user/page.tsx` upserts User by Clerk userId via emailAddress
- Env validation: `@t3-oss/env-nextjs` + Zod in `src/env.js`
- Scripts: 14 npm scripts (dev, build, check, db:*, lint, format, typecheck, preview)
- No tests, no CI, no deployment config
- Critical bug: `postRouter` references `ctx.db.post` but schema only has `User` model

## New README Structure
1. **Project Title & Description** - What is dinosys (1-2 sentences)
2. **Tech Stack** - Accurate list with versions
3. **Prerequisites** - Node 20+, PostgreSQL, Clerk account
4. **Quick Start** - Executable setup commands
5. **Environment Variables** - .env.example reference, src/env.js schema
6. **Database Workflow** - Migrations (db:generate), deploy (db:migrate), push (db:push), studio
7. **Available Commands** - Table from package.json scripts
8. **Project Structure** - Key directories under src/
9. **Architecture Overview** - Auth → API → DB → UI flow
10. **Validation & Quality** - `npm run check` (lint + typecheck)
11. **Known Issues** - Post model missing from schema
12. **Documentation Links** - Placeholder for future docs

## Implementation Steps
1. Write new README.md content (replacing entire file)
2. Verify every command matches package.json scripts exactly
3. Verify env setup matches .env.example and src/env.js
4. Verify database commands match Prisma schema (PostgreSQL, migrate dev)
5. Verify architecture descriptions match actual code (Clerk, tRPC, etc.)
6. Run `git diff README.md` to confirm only README changed
7. Confirm no other files modified

## Validation Checklist
- [ ] All npm scripts from package.json documented
- [ ] DATABASE_URL setup uses .env.example reference
- [ ] PostgreSQL noted (not SQLite)
- [ ] Clerk auth documented (not NextAuth)
- [ ] Prisma output path noted (`../generated/prisma`)
- [ ] Post model discrepancy called out
- [ ] No deployment instructions (none verified)
- [ ] No fabricated features

## Out of Scope
- Fixing the missing Post model in schema
- Adding CI/deployment configuration
- Creating separate documentation files