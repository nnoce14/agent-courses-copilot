import type { GetHealthcheckQuery, SearchCoursesQuery } from '@axc/application-services';
import { Hono } from 'hono';
import { registerCoursesRoute } from './courses/courses.route.ts';
import { registerHealthcheckRoute } from './healthcheck/healthcheck.route.ts';

export interface RestAppDependencies {
	readonly getHealthcheck: GetHealthcheckQuery;
	readonly searchCourses: SearchCoursesQuery;
}

/**
 * Composition-root factory: builds the Hono app and registers all routes,
 * with every application-service dependency injected explicitly rather than
 * imported/constructed inside this package.
 */
export function createRestApp(dependencies: RestAppDependencies): Hono {
	const app = new Hono();
	registerHealthcheckRoute(app, dependencies.getHealthcheck);
	registerCoursesRoute(app, dependencies.searchCourses);
	return app;
}
