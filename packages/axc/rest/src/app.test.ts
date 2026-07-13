import { describe, expect, it } from 'vitest';
import { createRestApp } from './app.ts';

describe('GET /health', () => {
	it('returns 200 with the healthcheck contract using the injected use case', async () => {
		const app = createRestApp({
			getHealthcheck: async () => ({
				status: 'ok',
				service: 'agentCourses-api',
				projectCode: 'axc',
				environment: 'test',
				timestamp: '2026-01-01T00:00:00.000Z',
			}),
			searchCourses: async () => ({
				items: [],
				page: 1,
				pageSize: 10,
				totalItems: 0,
				totalPages: 0,
			}),
		});

		const response = await app.request('/health');

		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toStrictEqual({
			status: 'ok',
			service: 'agentCourses-api',
			projectCode: 'axc',
			environment: 'test',
			timestamp: '2026-01-01T00:00:00.000Z',
		});
	});
});
