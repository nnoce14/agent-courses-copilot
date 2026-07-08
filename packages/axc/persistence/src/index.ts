/**
 * Persistence layer — extension point.
 *
 * This package defines storage-agnostic ports (interfaces) that
 * application-services can depend on without knowing about MongoDB/Mongoose.
 * Concrete adapters live in `@axc/service-mongoose` and are wired together by
 * the composition root (`apps/api`).
 *
 * The minimal healthcheck feature has no persistence needs today, so only a
 * `DataStorePing` port is scaffolded — a natural seam for a future
 * `GET /health/ready` that checks downstream dependencies. Add repository
 * interfaces here as new bounded contexts are introduced (see CellixJs
 * `packages/<context>/persistence` for reference patterns).
 */
export type { DataStorePing } from './data-store-ping.ts';
