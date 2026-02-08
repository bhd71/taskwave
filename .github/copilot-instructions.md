# Copilot instructions for TaskWave

## Big-picture architecture
- Turborepo monorepo with NestJS API and Next.js web app. Root task orchestration lives in [turbo.json](turbo.json) and scripts in [package.json](package.json).
- API structure: feature modules under [apps/api/src/core](apps/api/src/core) (e.g., boards, users) wired in [apps/api/src/app.module.ts](apps/api/src/app.module.ts).
- Database layer uses Drizzle ORM with a shared provider token `DRIZZLE_DB` in [apps/api/src/db/drizzle/drizzle.provider.ts](apps/api/src/db/drizzle/drizzle.provider.ts) and schema in [apps/api/src/db/schema](apps/api/src/db/schema).
- Data model: `users` ↔ `boards` many-to-many via `users_to_boards` (see [apps/api/src/db/schema/userToBoards.ts](apps/api/src/db/schema/userToBoards.ts)).
- Web app uses Next.js App Router in [apps/web/app](apps/web/app). The board feature uses a parallel route for modals (`@modal` + route interception) in [apps/web/app/board](apps/web/app/board).

## API patterns and data flow
- Controllers expose REST endpoints (`/board`, `/users`) and delegate to services; see [apps/api/src/core/board/board.controller.ts](apps/api/src/core/board/board.controller.ts) and [apps/api/src/core/users/users.controller.ts](apps/api/src/core/users/users.controller.ts).
- DTOs use class-validator + Swagger decorators (e.g., `CreateBoardDto`) in [apps/api/src/core/board/dto](apps/api/src/core/board/dto) and [apps/api/src/core/users/dto](apps/api/src/core/users/dto).
- Global validation is enabled in [apps/api/src/main.ts](apps/api/src/main.ts) via `ValidationPipe`, and Swagger docs are served at `/api/docs`.

## Web patterns and integration
- API calls are through RTK Query in [apps/web/app/lib/services/boardsApi.ts](apps/web/app/lib/services/boardsApi.ts) using `NEXT_PUBLIC_API_URL` as base, then `/board` for endpoints.
- State is provided via `StoreProvider` and `makeStore` in [apps/web/app/StoreProvider.tsx](apps/web/app/StoreProvider.tsx) and [apps/web/app/lib/store.ts](apps/web/app/lib/store.ts) (note: reducer object is currently empty; middleware adds RTK Query).
- UI components are a mix of app-local components under [apps/web/components/ui](apps/web/components/ui) and shared components from `@repo/ui`.
- Path alias `@/` resolves to [apps/web](apps/web) (see [apps/web/tsconfig.json](apps/web/tsconfig.json)).

## Critical workflows
- Root tasks: `pnpm dev`, `pnpm build`, `pnpm test`, `pnpm lint`, `pnpm format` (Turbo runs across apps/packages).
- API tasks in [apps/api/package.json](apps/api/package.json): `pnpm --filter api dev`, `start:debug`, and Drizzle workflows (`generate`, `migrate`, `studio`). Requires `DATABASE_URL`.
- Web tasks in [apps/web/package.json](apps/web/package.json): `pnpm --filter web dev` (port 3001) and `check-types`.
