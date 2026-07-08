import type { GetHealthcheckQuery } from '@axc/application-services';
import { Hono } from 'hono';
import { registerHealthcheckRoute } from './healthcheck/healthcheck.route.ts';

export interface RestAppDependencies {
	readonly getHealthcheck: GetHealthcheckQuery;
}

/**
 * Composition-root factory: builds the Hono app and registers all routes,
 * with every application-service dependency injected explicitly rather than
 * imported/constructed inside this package.
 */
export function createRestApp(dependencies: RestAppDependencies): Hono {
	const app = new Hono();
	registerHealthcheckRoute(app, dependencies.getHealthcheck);
	return app;
}
