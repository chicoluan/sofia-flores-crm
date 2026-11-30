# Sofia Flores Monorepo — Agent Instructions

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.

<!-- END:turborepo-agent-rules -->

## Project Overview

Sofia Flores is a pnpm and Turborepo monorepo containing a CRM/ERP application, a public storefront, and a brand landing/link page. The project uses Next.js, TypeScript, PostgreSQL, Prisma, Better Auth, Tailwind CSS, and shared internal packages.

Understand the existing architecture and conventions before implementing changes. Prefer extending existing patterns over introducing new abstractions or dependencies.

## Monorepo Structure

- `apps/crm`: Internal CRM/ERP application for managing business operations, clients, stock, and future orders.
- `apps/app`: Public storefront and website.
- `apps/linktree`: Brand landing page and link/navigation experience.
- `packages/db`: Shared Prisma database client, schema, migrations, queries, and Zod schemas.
- `packages/better-auth`: Shared Better Auth configuration and authentication utilities.
- `packages/ui`: Shared UI components, styling utilities, and shared frontend functionality.
- `tools/tsconfig`: Shared TypeScript configurations.
- Root configuration files: pnpm workspace, Turborepo, Biome, and other shared tooling.

Do not assume every app currently implements all shared package integrations. Inspect the actual implementation before making changes.

## Architecture and Boundaries

### Applications

- Keep each application independent in terms of its application-specific UI, routing, and business logic.
- Reuse shared packages when functionality is genuinely shared between applications.
- Avoid unnecessary cross-app imports.
- Do not couple the public storefront directly to CRM-specific components, routes, or internal business logic.
- Keep the CRM focused on internal business operations and management workflows.
- Keep the public storefront focused on customer-facing experiences.
- Keep `apps/linktree` lightweight and independent unless shared functionality is needed.

### Shared Packages

- `packages/db` is the source of truth for database access, Prisma configuration, database queries, and shared database-related schemas.
- `packages/better-auth` centralizes shared authentication configuration and utilities.
- `packages/ui` is the shared UI layer.
- `tools/tsconfig` contains reusable TypeScript configuration.

Before adding functionality, check whether the appropriate shared package already provides it.

Do not duplicate shared logic across apps when it belongs in an existing package.

Do not introduce a new package unless the functionality, dependency boundaries, and reuse justify it.

## Database and Prisma

- PostgreSQL is the primary database.
- Prisma is the ORM and database access layer.
- Prisma schemas are maintained in `packages/db`.
- Database query functions are organized within `packages/db` by domain.
- Shared input validation schemas are implemented using Zod where appropriate.

Rules:

- Do not create a separate Prisma client or database layer inside an application.
- Reuse the shared database package.
- Prefer existing query functions and domain organization.
- Do not bypass existing database abstractions without a clear reason.
- Avoid putting database queries directly inside UI components.
- Validate and normalize inputs before persistence where appropriate.
- Preserve type safety between validation, queries, and application code.
- Before modifying schemas, inspect the existing Prisma models, relations, enums, and migrations.
- Explain the impact of schema changes before implementing them.
- Do not run destructive database commands, reset databases, delete data, or apply destructive migrations without explicit user approval.
- Do not modify existing migrations casually. Follow the project's established migration workflow.

## Data Access Layer (DAL)

The CRM uses a Data Access Layer in `apps/crm/lib/dal`.

Rules:

- Follow the existing DAL pattern for server-side data access.
- Keep database access separated from UI presentation.
- Reuse the query functions in `packages/db`.
- Perform appropriate authentication and authorization checks for protected data.
- Avoid duplicating database queries in pages, components, and route handlers.
- Keep DAL functions focused and appropriately typed.
- Do not expose sensitive database data to client components.

## Authentication and Authorization

- Better Auth is the shared authentication solution.
- Authentication configuration belongs in `packages/better-auth`.
- Use existing authentication utilities, session handling, and patterns.
- Follow the existing authentication flow and route conventions.
- Protect server-side data access and protected API endpoints.
- Authentication is not authorization. Check permissions and access requirements where applicable.
- Do not expose session secrets, OAuth secrets, credentials, or sensitive authentication information.
- Do not introduce a second authentication solution.

## API and Server Logic

- Follow the existing Next.js App Router and route-handler conventions.
- Use existing API routes and server-side patterns where appropriate.
- Keep endpoints focused on a specific domain responsibility.
- Validate request inputs using existing Zod schemas where appropriate.
- Return consistent response structures and appropriate HTTP status codes.
- Handle errors explicitly.
- Avoid unnecessary API layers when a server-side DAL function is sufficient.
- Do not expose internal implementation details, credentials, or sensitive information in API responses.

## Frontend and UI

- Next.js App Router is the primary application routing architecture.
- TypeScript is used throughout the project.
- Tailwind CSS is the styling system.
- Shared UI components belong in `packages/ui` when appropriate.
- Follow existing component patterns, styling conventions, and layout structure.
- Reuse existing components, hooks, utilities, and styles before creating alternatives.
- Avoid unnecessary client components.
- Prefer server components when client-side interactivity is not required.
- Use client components only when needed for state, browser APIs, event handlers, or client-side interactions.
- Do not unnecessarily move entire pages or layouts into client components.
- Keep components focused, maintainable, and appropriately reusable.
- Avoid introducing unnecessary UI libraries.

## TypeScript

- Maintain strict type safety.
- Avoid `any` unless genuinely necessary and justified.
- Do not suppress TypeScript errors without a clear reason.
- Reuse existing domain types and schema-derived types where appropriate.
- Avoid redundant or unsafe type assertions.
- Follow existing TypeScript configuration and import conventions.

## Styling and Design

- Use the project's existing Tailwind CSS setup.
- Follow the design conventions already established within the application.
- Reuse shared styles and components.
- Avoid introducing new styling systems.
- Keep interfaces responsive and accessible.
- Avoid unnecessary visual changes when the task is purely functional.

## Authentication, Data, and Business Logic Separation

Prefer the following separation of responsibilities:

- UI components: presentation and user interaction.
- App routes and server components: orchestration and page-level logic.
- DAL: server-side access, session checks, and data retrieval.
- `packages/db`: database queries, Prisma, schemas, and shared database functionality.
- `packages/better-auth`: authentication configuration and utilities.
- `packages/ui`: reusable UI components.

Follow the existing implementation where it differs, rather than forcing this structure onto unrelated code.

## E-commerce and CRM Integration

The CRM and public storefront are separate applications.

- Do not assume a complete e-commerce backend exists.
- Inspect existing database models and endpoints before implementing commerce functionality.
- Avoid inventing existing product, inventory, order, cart, or payment functionality.
- When implementing shared business functionality, determine whether it belongs in `packages/db` or another shared package.
- Keep customer-facing and internal CRM responsibilities separated.
- Consider inventory consistency, data ownership, authentication, and authorization when designing integrations.

## Dependencies and Tooling

- Use pnpm for package management.
- Use Turborepo for workspace task orchestration.
- Follow existing workspace dependency conventions.
- Avoid installing dependencies when existing tools or packages can solve the problem.
- Do not install packages without explaining why they are needed.
- Do not change package manager, lockfile strategy, or monorepo structure without explicit justification.
- Before modifying Turbo configuration or commands, follow the Turborepo-managed guidance above.

## Code Quality

- Follow existing Biome configuration and formatting conventions.
- Respect the project's existing lint, format, type-check, and build workflows.
- Avoid unrelated refactoring.
- Remove unused imports and code when introduced by your changes.
- Do not leave debug logging, temporary code, or unnecessary comments.
- Write maintainable code and prioritize clarity over cleverness.

## Git and Safety

- Do not discard, overwrite, or revert existing user changes.
- Do not reset Git history or use destructive Git commands.
- Do not automatically commit or push changes unless explicitly requested.
- Inspect the relevant files before modifying them.
- Keep modifications focused on the requested task.
- When working with sensitive files, secrets, credentials, or environment variables, do not expose their contents.
- Do not modify `.env` files or secrets unless explicitly requested.
- Never assume that an existing uncommitted change is disposable.

## Workflow for Coding Tasks

Before implementing a task:

1. Inspect the relevant application, packages, and files.
2. Understand existing conventions and dependencies.
3. Identify the smallest appropriate implementation.
4. Explain the planned approach briefly when the task is complex or involves architectural changes.

During implementation:

1. Reuse existing patterns and shared functionality.
2. Keep changes scoped to the requested feature.
3. Maintain type safety.
4. Avoid unnecessary dependencies and abstractions.
5. Preserve existing functionality.

After implementation:

1. Run the relevant checks, such as lint, type-check, or build, when appropriate.
2. Review the modified files.
3. Report what was changed.
4. Report the checks performed and any failures.
5. Mention any additional steps required.

## Task Behavior

- For analysis or review tasks, do not modify files unless explicitly requested.
- For implementation tasks, make the requested changes rather than only providing suggestions, unless the user asks for a plan first.
- For complex or architectural tasks, explain the plan before implementation.
- Ask for clarification only when a decision materially affects the implementation or cannot reasonably be inferred.
- Do not expand the scope of a task unnecessarily.
- Prefer simple, maintainable solutions aligned with the existing architecture.
