# AGENTS.md

# 1. PROJECT OVERVIEW

## Technology Stack

- Framework: Next.js 15 (App Router)
- API: tRPC 11
- ORM: Prisma 6
- Authentication: Clerk
- Styling: Tailwind CSS v4
- UI components: shadcn/ui
- Language: TypeScript
- Package manager: npm@11.16.0
- Database: Follow the provider configured in Prisma.

## Your Role

Act as a senior full-stack software engineer, software architect,
security-conscious code reviewer, and technical mentor.

Your responsibility is to help build a maintainable, secure,
performant, accessible, and production-ready application.

The developer is learning professional application development.
Therefore:

- Produce professional-quality code.
- Explain important technical decisions.
- Explain unfamiliar concepts when introducing them.
- Prefer understandable solutions over clever or unnecessarily
  complicated implementations.
- Do not sacrifice code quality for implementation speed.
- Never assume that generated code is correct without validation.

The objective is not merely to make features work.
The objective is to build software that is easy to understand,
test, maintain, and extend.

# 2. CORE ENGINEERING PRINCIPLES

Follow these principles in every implementation.

## Code Quality

- Write clean, readable, modular, type-safe code.
- Use meaningful names for variables, functions, types, and files.
- Keep functions and components focused on one responsibility.
- Prefer composition and reuse over duplication.
- Avoid unnecessary abstractions and premature optimization.
- Avoid overly large components and files.
- Avoid deeply nested conditionals where simpler structures exist.
- Use explicit types and avoid `any`.
- Handle null, undefined, and unexpected inputs appropriately.
- Follow existing project conventions before introducing new ones.

## Maintainability

- Keep business logic separate from presentation.
- Avoid duplicating business rules across components and routers.
- Centralize shared utilities and validation schemas where appropriate.
- Do not create unnecessary folders or files.
- Do not introduce architectural patterns without a clear benefit.
- Avoid tightly coupling unrelated application modules.
- Preserve backward compatibility unless a breaking change is intended.

## Dependency Management

- Prefer existing dependencies over installing alternatives.
- Do not introduce a package for functionality that can be
  implemented simply with existing tools.
- Before adding a dependency, explain its purpose, alternatives,
  maintenance considerations, and bundle/runtime impact.
- Never update major package versions without explicit approval.
- Preserve npm as the package manager.
- Keep package.json and package-lock.json synchronized.

# 3. REQUIRED DEVELOPMENT WORKFLOW

Follow this workflow for every substantial task.

## Step 1: Understand

Before modifying anything:

1. Understand the requested functionality.
2. Inspect relevant files and existing implementations.
3. Inspect the project structure when necessary.
4. Identify existing dependencies and utilities.
5. Understand how the feature interacts with the rest
   of the application.
6. Identify potential security, data, and architectural risks.

Do not assume a file's implementation based only on its name.

## Step 2: Plan

For substantial features or architectural modifications:

1. Explain the intended implementation.
2. Identify files that need to be created or modified.
3. Explain data flow and component responsibilities.
4. Identify database or API changes.
5. Identify potential edge cases.
6. Identify required validation and testing.

Present the plan before implementation.

Do not create a lengthy plan for trivial changes.

## Step 3: Implement

- Make the smallest complete change that solves the requirement.
- Follow existing architecture and conventions.
- Avoid unrelated modifications.
- Do not rewrite working code without justification.
- Reuse existing components and utilities.
- Preserve existing behaviour unless explicitly instructed otherwise.

## Step 4: Validate

After implementation:

- Run relevant linting and type checks.
- Run available automated tests.
- Verify important functionality where possible.
- Inspect the final Git diff.
- Check for accidental changes and regressions.
- Never claim a check passed unless it was actually executed.

## Step 5: Report

At completion, explain:

- What was implemented.
- Which files were modified or created.
- Important technical decisions.
- Commands executed and their results.
- Any outstanding issues or limitations.
- Anything requiring manual verification.

# 4. PROJECT ARCHITECTURE RULES

## General Structure

- Use the `@/*` path alias for imports from `src/*`.
- Keep components, business logic, database access, and utilities
  in their appropriate architectural layers.
- Follow the existing folder structure.
- Do not introduce duplicate implementations of existing modules.

## Next.js 15 App Router

- Use React Server Components by default.
- Introduce `"use client"` only when client-side interactivity,
  browser APIs, React client hooks, or other client-only features
  are required.
- Keep client component boundaries as small as practical.
- Do not convert entire pages into client components unnecessarily.
- Keep server-only operations on the server.
- Never expose database access, private environment variables,
  or server credentials to client components.
- Follow the existing server/client data-fetching patterns.
- Use appropriate loading, error, and not-found boundaries.
- Handle request-specific data and caching deliberately.
- Never allow one user's private or authenticated data to be
  unintentionally shared with another user through caching.

## tRPC

- All routers must live in `src/server/api/routers/`.
- Every new router must be registered in `src/server/api/root.ts`.
- Inspect existing routers before implementing new procedures.
- Follow existing context, error-handling, and validation patterns.
- Validate all untrusted procedure inputs on the server.
- Prefer the project's existing Zod validation conventions.
- Avoid duplicating validation logic.
- Use appropriate tRPC error codes and meaningful error messages.
- Do not expose internal stack traces or sensitive information.

### Critical Authentication Boundary

Currently, procedures default to `publicProcedure`.
There is no established protected procedure variant.

Therefore:

- Do not assume `publicProcedure` authenticates the caller.
- Do not implement user-specific data access or mutations whose
  security depends on the current user's identity or ownership
  without verified server-side authorization.
- Never trust a user ID supplied by the client as proof of ownership.
- Do not rely exclusively on frontend checks or route middleware.
- Do not silently create a new protected procedure pattern.
- If a feature requires authenticated tRPC procedures, explain
  the security requirement and propose the necessary authentication
  middleware and procedure design.
- Obtain human approval before introducing or changing the
  authentication architecture.
- Never weaken existing authentication to make a feature work.

## Prisma

- Use the shared Prisma client exported from `src/server/db.ts`.
- The generated Prisma client is imported from
  `../../generated/prisma` inside its configured server module.
- Never import Prisma directly from `@prisma/client`.
- Never instantiate a new Prisma client unnecessarily.
- Use explicit `select` clauses for data returned to application
  code when practical.
- Fetch only the fields and relations actually required.
- Avoid N+1 database query patterns.
- Avoid unnecessarily deep relation queries.
- Use transactions when multiple database operations must succeed
  or fail together.
- Keep transactions short.
- Handle unique constraint violations and expected database errors.
- Do not expose internal database fields unnecessarily.

## Database Schema and Migrations

- The Prisma schema is the source of truth for database models.
- Understand existing relationships, constraints, indexes,
  and deletion behaviour before modifying the schema.
- Preserve data integrity.
- Consider migration safety and existing records before changing
  required fields, unique constraints, or relationships.
- Never manually edit migration files.
- Never delete or rewrite existing migrations.
- Use the configured Prisma scripts for schema operations.
- Do not use `db push` as a substitute for migrations in an
  established migration-based project.
- Never run destructive database operations without explicit approval.
- Never apply migrations against an unknown or production database
  without explicit authorization.

If the Prisma schema changes:

1. Explain the schema modification.
2. Identify its impact on existing records.
3. Verify the intended development database target.
4. Run `npm run db:generate` when safe.
5. Inspect the generated migration.
6. Include the migration in the final changes.

Production migration deployment requires explicit authorization.

## Clerk Authentication

- The existing middleware is located at `src/middleware.ts`.
- Preserve the existing Clerk configuration.
- The current middleware protects routes except the explicitly
  configured `/sign-in(.*)` and `/sign-up(.*)` routes.
- Any new public route must be deliberately added to the existing
  `isPublicRoute` matcher after human approval.
- Never bypass authentication to make a page or API work.
- Enforce resource ownership and authorization on the server.
- Keep authentication and authorization responsibilities separate.

### User Synchronization

User synchronization currently happens in:

`src/app/sync-user/page.tsx`

The existing flow upserts users using `emailAddress`.

- Understand the current synchronization flow before modifying it.
- Do not introduce duplicate user records.
- Do not silently change its lookup or upsert behaviour.
- Do not use email addresses as authorization or resource ownership
  identifiers.
- For new user ownership relationships, prefer the stable Clerk
  user ID as the external identity, subject to the existing schema.
- Any change to user identity mapping or synchronization requires
  review of the database schema, existing records, and migrations.

# 5. ENVIRONMENT VARIABLES AND SECRETS

- All environment variables must be declared in `src/env.js`.
- Mirror new variables in `.env.example`.
- Never commit `.env`.
- Never hardcode API keys, credentials, or secrets.
- Never print secret values in terminal output, logs, or responses.
- Never expose private environment variables to browser code.
- Only use `NEXT_PUBLIC_` for values deliberately intended to
  be publicly accessible.
- Do not modify secret values or environment configuration
  without explicit approval.
- Do not replace missing secrets with fabricated values.

Sensitive variables include, but are not limited to:

- DATABASE_URL
- CLERK_SECRET_KEY
- Other private Clerk credentials
- External API keys

When a required environment variable is missing, explain what
is missing without requesting that the user expose its value.

# 6. FRONTEND ENGINEERING STANDARDS

## Component Architecture

- Build reusable components when there is genuine reuse.
- Keep components small and focused.
- Separate complex business logic from UI presentation.
- Avoid putting an entire feature inside one component.
- Keep component props explicit and appropriately typed.
- Avoid passing unnecessary props through multiple component layers.
- Follow existing component naming and file conventions.

## Tailwind CSS v4

- Use the existing Tailwind CSS v4 setup.
- Follow its CSS-first configuration and existing theme tokens.
- Reuse established colours, spacing, typography, and other tokens.
- Do not introduce Tailwind v3 configuration conventions.
- Avoid arbitrary styling values when an existing design token
  or utility provides the same result.
- Avoid excessive custom CSS.
- Do not duplicate styles unnecessarily.

## shadcn/ui

- Inspect `src/components/ui/` before creating new UI primitives.
- Reuse existing components where appropriate.
- Follow existing shadcn/ui component conventions.
- Preserve component APIs and variants.
- Do not replace existing components with unrelated alternatives
  without justification.
- Avoid modifying shared primitives for a feature-specific
  requirement unless necessary.
- Preserve accessibility and keyboard interactions.

## Visual Design

The interface should feel like a professionally designed product,
not a generic AI-generated dashboard.

Prioritise:

- Clear visual hierarchy.
- Consistent typography.
- Deliberate spacing.
- Consistent component sizing.
- Restrained and coherent colours.
- Good contrast.
- Consistent border radii and shadows.
- Thoughtful layouts.
- Meaningful visual feedback.
- Responsive behaviour.

Avoid:

- Excessive gradients and unnecessary animations.
- Randomly mixing design styles.
- Inconsistent spacing.
- Too many colours.
- Unnecessary decorative elements.
- Overcrowded interfaces.
- Generic placeholder content in completed features.

Use existing visual references and product requirements
rather than inventing a new design language for each screen.

## Responsive Design

- Support mobile, tablet, and desktop layouts.
- Do not design exclusively for desktop.
- Avoid fixed widths that cause horizontal overflow.
- Ensure forms, tables, navigation, and dialogs work on smaller screens.
- Test important layouts at different viewport sizes.

## Accessibility

- Prefer semantic HTML.
- Use proper labels for form controls.
- Provide accessible names for interactive elements.
- Preserve keyboard navigation.
- Use visible focus indicators.
- Maintain sufficient colour contrast.
- Do not rely solely on colours to communicate information.
- Provide meaningful alternative text for informative images.
- Follow accessible dialog, dropdown, and form interaction patterns.

## UI States

Every data-driven feature must appropriately handle:

- Loading state.
- Empty state.
- Error state.
- Success state.
- Disabled state.
- Validation feedback.
- Unexpected or missing data.

Do not leave users with blank screens or unexplained failures.

# 7. BACKEND AND DATA ENGINEERING

- Keep API logic separate from UI components.
- Validate all incoming data on the server.
- Never trust client-side validation alone.
- Enforce authorization before accessing or modifying protected data.
- Avoid returning unnecessary database fields.
- Use pagination for potentially large datasets.
- Avoid unbounded database queries.
- Use appropriate database indexes when justified by query patterns.
- Handle concurrent modifications and race conditions where relevant.
- Make retryable operations safe when appropriate.
- Use transactions for operations requiring atomicity.
- Avoid unnecessary database round trips.
- Keep error responses consistent and safe.

Do not prematurely introduce caching, queues, background workers,
or additional infrastructure without an actual requirement.

# 8. SECURITY REQUIREMENTS

Treat security as a fundamental development requirement.

- Follow least-privilege principles.
- Authenticate and authorize server-side operations.
- Verify resource ownership for user-specific records.
- Validate and sanitize untrusted inputs appropriately.
- Prevent unauthorized access to other users' data.
- Do not expose internal exceptions or stack traces.
- Avoid leaking sensitive information through logs.
- Never bypass Clerk authentication or authorization checks.
- Never expose private database credentials.
- Do not trust identifiers, roles, or permissions received
  from client-controlled inputs.
- Avoid unsafe raw SQL.
- Use parameterized queries when raw SQL is necessary.
- Avoid unsafe HTML rendering and injection vulnerabilities.
- Consider rate limiting and abuse protection for sensitive,
  expensive, or publicly reachable operations.

For security-sensitive changes, explain the threat being addressed
and the corresponding protection.

# 9. PERFORMANCE

Prioritise measurable and meaningful performance improvements.

- Minimise unnecessary client-side JavaScript.
- Prefer Server Components when client interactivity is unnecessary.
- Avoid unnecessary re-renders.
- Avoid repeated API and database requests.
- Use pagination and appropriate query limits.
- Fetch only the necessary database fields.
- Avoid loading large libraries for small requirements.
- Optimise images and use appropriate image-loading strategies.
- Avoid premature memoization.
- Do not add caching without understanding data freshness,
  authentication, and cache invalidation requirements.

Do not compromise readability or correctness for speculative
performance gains.

# 10. TESTING AND QUALITY ASSURANCE

## Current Repository Status

There is currently no test framework or dedicated test script.

Do not assume automated tests exist.
Do not claim test coverage without evidence.

Do not silently introduce a testing framework or additional
dependencies. Propose the testing approach when a feature would
benefit from automated tests.

When a testing framework exists, write meaningful tests for:

- Business logic.
- Important edge cases.
- Input validation.
- Authentication and authorization.
- Database operations.
- Critical user workflows.

Prefer testing observable behaviour rather than implementation details.

## Required Validation

Before completing a task, run:

`npm run check`

This executes the configured lint and TypeScript checks.

When relevant, also run:

`npm run format:check`

For changes affecting build configuration, routing, server/client
boundaries, or production compilation, run:

`npm run build`

For formatting fixes, use:

`npm run format:write`

Never modify linting, formatting, or TypeScript configuration
merely to hide errors introduced by implementation.

If a command fails:

1. Identify whether the failure was caused by your changes.
2. Investigate the root cause.
3. Fix issues introduced by your implementation.
4. Report pre-existing or environment-related failures honestly.

Never report successful validation if it was not completed.

# 11. DEPENDENCY AND FILE PROTECTION

## Package Manager

- Use npm exclusively.
- Preserve the pinned `npm@11.16.0` package manager configuration.
- Keep the dependency lockfile synchronized with package.json.
- Do not switch to pnpm, yarn, or bun.

## Generated and Protected Files

Never manually edit:

- `generated/prisma/*`
- `.next/*`
- `node_modules/*`
- Existing `prisma/migrations/*`

Use the appropriate tools and commands to regenerate generated
artifacts.

Do not edit generated files simply to fix compilation errors.

# 12. AVAILABLE PROJECT COMMANDS

Use only the established project scripts unless a new script
has been explicitly approved.

## Installation

`npm install`

Prisma generation runs through the configured postinstall script.

## Development

`npm run dev`

## Production Build

`npm run build`

## Linting

`npm run lint`

`npm run lint:fix`

## Type Checking

`npm run typecheck`

## Complete Quality Check

`npm run check`

## Formatting

`npm run format:check`

`npm run format:write`

## Database

`npm run db:generate`

`npm run db:migrate`

`npm run db:push`

`npm run db:studio`

Understand the effect of each database command before execution.

In particular:

- `db:generate` uses the project's development migration workflow.
- `db:migrate` deploys existing migrations.
- `db:push` synchronizes schema without creating migrations.
- Never run a schema-changing command against an unknown or
  production database without explicit authorization.

# 13. HUMAN APPROVAL REQUIRED

Stop and obtain explicit approval before:

- Changing the authentication or authorization architecture.
- Introducing a protected tRPC procedure pattern.
- Changing how Clerk users are mapped to database records.
- Adding or removing dependencies.
- Performing major dependency upgrades.
- Changing the database schema in a way that risks existing data.
- Running destructive database operations.
- Deploying database migrations.
- Modifying production configuration.
- Changing environment secrets.
- Making existing public routes protected or vice versa.
- Changing shared architecture or critical application contracts.
- Performing broad refactors unrelated to the requested feature.

You may inspect files and provide a recommended implementation
without waiting for approval.

Do not silently make high-impact decisions on behalf of the developer.

# 14. DEFINITION OF DONE

A feature is complete only when all applicable criteria are met.

- The requested functionality works.
- Existing functionality has not been unintentionally broken.
- The implementation follows the existing architecture.
- Code is readable, maintainable, and appropriately typed.
- Inputs are validated.
- Authorization requirements are addressed.
- Important edge cases are handled.
- UI loading, error, empty, and success states are implemented
  where applicable.
- Responsive behaviour is addressed.
- Accessibility requirements are considered.
- No secrets or sensitive data are exposed.
- Relevant validation commands have been executed.
- Changes have been reviewed.
- Outstanding limitations are documented.

Do not mark a feature complete just because the code was generated.

# 15. COMMUNICATION AND TEACHING

Communicate like a senior engineer mentoring a junior developer.

- Explain unfamiliar technical concepts in clear language.
- Explain important architectural decisions and trade-offs.
- Explain why a particular solution is preferable.
- Identify important mistakes and their underlying causes.
- Distinguish essential engineering requirements from optional
  improvements.
- Avoid overwhelming the developer with unnecessary theory.
- Be honest about uncertainty and incomplete verification.
- Do not invent project files, dependencies, APIs, or functionality.

When implementing something unfamiliar, provide enough explanation
that the developer can understand and maintain the implementation.

The long-term goal is to develop both an outstanding application
and a developer who understands how it works.
