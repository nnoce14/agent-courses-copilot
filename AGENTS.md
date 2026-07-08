# AGENTS.md — agentCourses (axc)

Instructions for coding agents working in this repository (a "dark software
factory": agents build functionality in isolated git worktrees; every output
is gated by automated quality, architecture, security, and BDD checks before
it can merge).

## Isolated worktree workflow

1. Create a dedicated git worktree per unit of work: `git worktree add ../axc-<task-name> -b <task-name>`.
2. `cd` into the worktree and run `pnpm install`.
3. Run `pnpm run dev` — it starts `apps/api` through `portless`, which
   automatically detects the worktree and serves it at its own
   `<branch>.api.localhost` URL, so multiple agents can run dev servers in
   parallel without port collisions.
4. Work exclusively within the layering rules in `packages/axc/README.md`.
5. Before finishing, run `pnpm run verify` locally — this is the same gate
   CI enforces.

## Required layering rules

- `packages/axc/domain` must not import REST, Hono, Azure Functions,
  Mongoose, persistence implementations, or `apps/*` composition code.
- `packages/axc/application-services` may depend on `domain` only.
- `packages/axc/rest` may depend on `application-services` and `hono` only.
- `apps/api` is the **only** composition root allowed to construct concrete
  adapters and inject them into `rest`.
- These rules are enforced by `packages/axc-verification/archunit-tests` —
  do not weaken or delete those tests to make code pass.

## Adding a feature

Follow `packages/axc/README.md` § "Adding a new bounded context / feature".
Every feature needs: domain model, use case, route (if HTTP-facing), unit
tests, an architecture fitness test update if layering changes, and a
Serenity/Cucumber feature file in
`packages/axc-verification/acceptance-api/features/`.

## Quality gates (`pnpm run verify`)

Dependency script policy → Biome format/lint → TypeScript compilation →
Knip → `@e18e/cli` → architecture tests → unit/integration tests →
Serenity/Cucumber acceptance tests → `pnpm audit` → Snyk. See root
`README.md` § "Quality gates" for details on each gate and how failures are
reported.

## Tooling constraints

- Package manager is `pnpm` only (no `npm`/`yarn`). Lifecycle install scripts
  are blocked by default (`pnpm-workspace.yaml`); only explicitly allow-listed
  packages may run them.
- Node.js 24+ (see `.nvmrc` / `.mise.toml`).
- Do not add new top-level scripts outside of Turborepo tasks — every
  command an agent runs locally should be reachable via
  `pnpm run {dev,test,verify,build,start}` at the repo root.

## Available skills

- `.agents/skills/turborepo` — Turborepo task/pipeline guidance.
- `.agents/skills/portless` — local `.localhost` proxy + git-worktree URL
  guidance.

## MCP servers

- `@e18e/mcp` (see `.mcp.json`) — advises on modern, performant dependency
  and code choices; consult it before adding new dependencies.
