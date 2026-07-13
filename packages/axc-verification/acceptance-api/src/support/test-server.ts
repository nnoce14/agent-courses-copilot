/**
 * Boots the same production wiring as `apps/api`'s composition root
 * (domain -> application-services -> rest), but as a self-contained fixture
 * for black-box acceptance testing over real HTTP. Kept independent of
 * `apps/api` so this package can exercise the axc packages directly without a
 * workspace dependency on the composition root.
 */
import { createGetHealthcheckQuery, createSearchCoursesQuery } from '@axc/application-services';
import { allCourses, searchCourses } from '@axc/domain';
import { createRestApp } from '@axc/rest';
import { type ServerType, serve } from '@hono/node-server';

export interface TestServer {
	readonly baseUrl: string;
	stop(): Promise<void>;
}

export async function startTestServer(): Promise<TestServer> {
	const getHealthcheck = createGetHealthcheckQuery({
		service: 'agentCourses-api',
		projectCode: 'axc',
		environment: 'test',
	});
	const courseRepository = {
		async search(criteria: Parameters<typeof searchCourses>[1]) {
			return searchCourses(allCourses, criteria);
		},
	};
	const searchCoursesQuery = createSearchCoursesQuery({ courseRepository });
	const app = createRestApp({ getHealthcheck, searchCourses: searchCoursesQuery });

	const server: ServerType = await new Promise((resolve) => {
		const instance = serve({ fetch: app.fetch, port: 0 }, () => resolve(instance));
	});

	const address = server.address();
	const port = typeof address === 'object' && address !== null ? address.port : 0;

	return {
		baseUrl: `http://127.0.0.1:${port}`,
		stop: () =>
			new Promise((resolve, reject) => {
				server.close((error) => (error ? reject(error) : resolve()));
			}),
	};
}
