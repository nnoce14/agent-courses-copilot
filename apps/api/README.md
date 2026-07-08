# @apps/api

The composition root for agentCourses (axc). This is the **only** package
allowed to:

- construct concrete application-services use cases and inject them into
  `@axc/rest` (see `src/app.ts`);
- import `@azure/functions` / `@marplex/hono-azurefunc-adapter` (see
  `src/functions/http-trigger.ts`);
- import `@axc/service-mongoose` once persistence is wired up.

## Runtime modes

| Command | What it does |
| --- | --- |
| `pnpm run dev` | Runs `src/server.ts` (plain `@hono/node-server`) with `node --watch`, through `portless run` for a stable `.localhost` URL and automatic git-worktree isolation. |
| `pnpm run build` | Type-checks (`tsc --build`), bundles with rolldown into `dist/server.js` (local) and `deploy/index.js` (Azure Functions v4), then zips `deploy/` into `dist/agentCourses-api.zip`. |
| `pnpm run start` | Runs the built `dist/server.js` — the documented local runtime mode; no Azure Functions Core Tools required. |

The `deploy/` folder produced by `build` is a self-contained Azure Functions
v4 "Run From Package" artifact (programmatic model, no `function.json`
needed). If you have Azure Functions Core Tools installed locally, you can
also run it directly: `func start --script-root deploy/`.

## GET /health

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

`environment` reflects `AXC_ENVIRONMENT` (falls back to `NODE_ENV`, then
`"local"`).
