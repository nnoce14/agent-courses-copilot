---
id: software-requirements-traceability-matrix
title: Software Requirements Traceability Matrix (SRTM)
sidebar_position: 1
---

# Software Requirements Traceability Matrix

Traces each functional/non-functional requirement to its implementation and
verification. Extend this table as new requirements are added — one row per
requirement.

| ID | Requirement | Implementation | Verification |
| --- | --- | --- | --- |
| REQ-001 | `GET /health` returns 200 with `{status, service, projectCode, environment, timestamp}` | `packages/axc/domain`, `packages/axc/application-services`, `packages/axc/rest`, `apps/api` | Unit tests (`*.test.ts` in each `axc` package), Serenity/Cucumber acceptance test (`packages/axc-verification/acceptance-api/features/healthcheck.feature`) |
| REQ-002 | Domain layer must not depend on REST/Hono/Azure Functions/Mongoose/persistence/composition code | `packages/axc/domain` | Architecture fitness tests (`packages/axc-verification/archunit-tests`) |
| REQ-003 | `apps/api` is the sole composition root injecting dependencies into `@axc/rest` | `apps/api/src/app.ts` | Architecture fitness tests (`packages/axc-verification/archunit-tests`) |
| REQ-004 | The build produces an Azure Functions v4 "Run From Package" zip artifact | `apps/api/rolldown.config.ts`, `apps/api/scripts/create-deploy-zip.mjs` | `pnpm --filter @apps/api run build` (manually verify `dist/agentCourses-api.zip` exists) |
