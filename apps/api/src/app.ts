import { createGetHealthcheckQuery, createSearchCoursesQuery } from '@axc/application-services';
import { isEnvironment } from '@axc/domain';
import { createRestApp } from '@axc/rest';
import { createInMemoryCourseRepository } from '@axc/service-mongoose';
import type { Hono } from 'hono';

const SERVICE_NAME = 'agentCourses-api';
const PROJECT_CODE = 'axc';

function resolveEnvironment(): 'local' | 'test' | 'production' {
	const raw = process.env['AXC_ENVIRONMENT'] ?? process.env['NODE_ENV'] ?? 'local';
	return isEnvironment(raw) ? raw : 'local';
}

/**
 * Composition root: the only place in `apps/api` allowed to construct
 * application-services use cases and inject them into `@axc/rest`. Both the
 * local Node.js entrypoint (`src/server.ts`) and the Azure Functions v4
 * entrypoint (`src/functions/http-trigger.ts`) call this to obtain the same
 * Hono app instance.
 */
export function createApp(): Hono {
	const getHealthcheck = createGetHealthcheckQuery({
		service: SERVICE_NAME,
		projectCode: PROJECT_CODE,
		environment: resolveEnvironment(),
	});

	const courseRepository = createInMemoryCourseRepository();
	const searchCourses = createSearchCoursesQuery({ courseRepository });

	return createRestApp({ getHealthcheck, searchCourses });
}
