/**
 * Hono routing layer. `apps/api` (the composition root) constructs the
 * application-services use cases and injects them here via
 * `createRestApp` — this package never constructs its own dependencies.
 *
 * Add new route modules as siblings of `healthcheck/` and wire them into
 * `createRestApp` as the product domain grows.
 */
export type { RestAppDependencies } from './app.ts';
export { createRestApp } from './app.ts';
