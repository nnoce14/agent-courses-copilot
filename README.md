# agentCourses (axc)

**agentCourses** exists to quantify how harness engineering, agentic coding
harnesses, and model selection affect software quality and delivery
efficiency.

This repository is a **dark software factory**: coding agents build
functionality in isolated git worktrees; every output passes automated
quality, architecture, security, and BDD gates before it can merge.

- **Project code**: `axc`
- **Package manager**: pnpm (workspaces + [Turborepo](https://turborepo.com))
- **License**: MIT

## Requirements

| Tool | Version | Notes |
| --- | --- | --- |
| Node.js | 24+ | See `.nvmrc` / `.mise.toml`. This project uses [mise](https://mise.jdx.dev) rather than nvm — run `mise install` in the repo root. |
| pnpm | ≥ 11 | Enabled via Corepack (`corepack enable`). No `npm`/`yarn`. |
| JRE | any recent version | Required by `serenity-bdd run` to generate the Serenity BDD HTML report. |
| [portless](https://portless.sh) | ≥ 0.15 | Trusted local HTTPS proxy; installed as a dev dependency, no separate global install required. |
| [Snyk CLI](https://docs.snyk.io/snyk-cli) | any | Optional locally — see "Snyk" below. |

```bash
mise install
corepack enable
pnpm install
```

## Folder structure

```
apps/
  api/                          # composition root: injects application-services into packages/axc/rest
  docs/                         # Docusaurus: API docs, MADR ADRs, SRTM
packages/
  cellix/                       # reusable workspace tooling packages (config-typescript, ...)
  axc-verification/
    acceptance-api/             # Serenity/Cucumber acceptance tests + HTML report generation
    archunit-tests/             # architecture fitness tests
  axc/
    domain/                     # DDD domain logic — no framework imports
    application-services/       # use-case orchestration
    rest/                       # Hono routing (DI'd from apps/api)
    persistence/                # storage-agnostic ports (extension point)
    service-mongoose/           # MongoDB/Mongoose adapters (extension point)
```

See `packages/axc/README.md` for the layering rules enforced between these
packages.

## Local developer workflow

| Command | What it does |
| --- | --- |
| `pnpm run dev` | Starts `apps/api` locally through [portless](https://portless.sh) with hot reloading (`node --watch`). Portless automatically gives each git worktree its own stable `.localhost` URL, so multiple agents can run dev servers in parallel without port collisions. |
| `pnpm run test` | Runs unit/integration tests (Vitest) and Serenity/Cucumber acceptance tests for the healthcheck. |
| `pnpm run verify` | Runs the full quality gate — see below. |
| `pnpm run build` | Type-checks, bundles `apps/api` with [rolldown](https://rolldown.rs), and produces `apps/api/dist/agentCourses-api.zip`, an Azure Functions v4 "Run From Package" compatible artifact. |
| `pnpm run start` | Starts the built API locally (`node apps/api/dist/server.js`) — a documented local runtime mode that does not require Azure Functions Core Tools. If Core Tools are installed, `func start --script-root apps/api/deploy/` also works against the build output. |

All of the above are plain Turborepo tasks (`turbo.json`) — there is no
tooling outside of `pnpm run {dev,test,verify,build,start}`.

## Agent workflow

See [`AGENTS.md`](./AGENTS.md) for the full isolated-worktree workflow,
layering rules, and available skills/MCP servers. In short: one git worktree
per unit of work, `pnpm run dev` for a parallel-safe local server, and
`pnpm run verify` before finishing.

## GET /health

The minimal scaffolded feature. Its contract is defined once
(`packages/axc/domain`) and reused across the REST layer, this README, the
docs site, and the Serenity/Cucumber acceptance test:

```
GET /health

200 OK
{
  "status": "ok",
  "service": "agentCourses-api",
  "projectCode": "axc",
  "environment": "local",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

See `apps/docs/docs/healthcheck.md` for the full write-up (run `pnpm --filter @apps/docs run dev` to view the docs site).

## Quality gates (`pnpm run verify`)

Runs, in order, continuing past failures to report every gate's status,
then exiting non-zero if any blocking gate failed:

1. **Dependency script policy** — fails if new packages requiring install
   scripts are added without explicit review (`pnpm-workspace.yaml`
   `onlyBuiltDependencies`).
2. **Biome** — format check + lint.
3. **TypeScript compilation** — `tsc --build` across all workspace packages.
4. **Knip** — finds unused files, exports, and dependencies.
5. **`@e18e/cli`** — modern/performant dependency & code analysis.
6. **Architecture fitness tests** (ArchUnitTS) — enforces the layering rules
   in `packages/axc/README.md`.
7. **Unit/integration tests** (Vitest).
8. **Serenity/Cucumber acceptance tests** — proves `GET /health` end-to-end
   and generates the Serenity BDD HTML report.
9. **`pnpm audit`**.
10. **Snyk** — see below.

### Snyk

Snyk is always *attempted* by `pnpm run verify`. In an environment without
Snyk credentials (no `snyk auth` / `SNYK_TOKEN`), the gate reports
**SKIPPED (non-blocking)** with the reason printed to the console — it never
fails silently, and it never silently does nothing. Once credentials are
available, this same command enforces Snyk normally. See
`scripts/verify/run-snyk.mjs`.

## CI

`.github/workflows/ci.yml` runs `pnpm install --frozen-lockfile` followed by
`pnpm run verify` on every push/PR — this is the actual enforcement
boundary. Husky + lint-staged (below) are local convenience only.

## Pre-commit checks (Husky + lint-staged)

`.husky/pre-commit` runs `lint-staged` (Biome format+lint on staged files)
for fast feedback — including for agent-authored changes. This is **not**
the enforcement boundary; `pnpm run verify` and CI are.

## Reference / inspiration

Configuration and architecture patterns in this scaffold are adapted from
[CellixJs/cellixjs](https://github.com/CellixJs/cellixjs), modernized where
appropriate (e.g. Node 24, rolldown, Hono instead of Apollo/Express,
`mongodb-memory-server-core` instead of `mongodb-memory-server`). Packages
under `packages/cellix/*` may be extended with more copied-and-modernized
CellixJs packages as new requirements emerge.
