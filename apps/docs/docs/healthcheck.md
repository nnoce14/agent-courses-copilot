---
id: healthcheck
title: Healthcheck API
sidebar_position: 1
---

# Healthcheck API

`GET /health` is the minimal functional slice scaffolded in this repository.
It proves the full stack — domain → application-services → rest →
composition root (`apps/api`) — end to end, and is the template new features
should follow.

## Contract

```
GET /health
```

### 200 OK

```json
{
  "status": "ok",
  "service": "agentCourses-api",
  "projectCode": "axc",
  "environment": "local",
  "timestamp": "2026-01-01T00:00:00.000Z"
}
```

| Field | Type | Description |
| --- | --- | --- |
| `status` | `"ok"` | Always `"ok"` today; reserved for future degraded states. |
| `service` | `string` | Human-readable service name (`agentCourses-api`). |
| `projectCode` | `string` | Always `"axc"`. |
| `environment` | `"local" \| "test" \| "production"` | Resolved from `AXC_ENVIRONMENT`, falling back to `NODE_ENV`, then `"local"`. |
| `timestamp` | `string` (ISO-8601) | Server time at request handling. |

## Where the contract is defined and reused

- **Domain**: `packages/axc/domain/src/healthcheck/health-report.ts` defines
  the `HealthReport` type and the pure `createHealthReport` factory.
- **Application services**: `packages/axc/application-services/src/healthcheck/get-healthcheck.query.ts`
  wraps it as a use case.
- **REST**: `packages/axc/rest/src/healthcheck/healthcheck.route.ts` exposes
  it as `GET /health` via Hono.
- **Composition root**: `apps/api/src/app.ts` wires the concrete
  service name, project code, and environment.
- **Acceptance tests**: `packages/axc-verification/acceptance-api/features/healthcheck.feature`
  exercises the same contract as a Serenity/Cucumber scenario.

## Try it locally

```bash
pnpm run dev
curl https://api.localhost/health
```
