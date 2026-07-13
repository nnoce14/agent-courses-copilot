import { CourseCatalogQueryValidationError } from '@axc/application-services';
import { describe, expect, it } from 'vitest';
import { createRestApp } from '../app.ts';

describe('GET /api/courses', () => {
	it('returns paginated courses using the injected query', async () => {
		const app = createRestApp({
			getHealthcheck: async () => ({ status: 'ok', service: 's', projectCode: 'axc', environment: 'test', timestamp: '' }),
			searchCourses: async () => ({
				items: [
					{
						id: 'course-001',
						title: 'Test Course',
						summary: 'Summary',
						modality: 'online',
						status: 'active',
						tags: ['test'],
						createdAt: '2026-01-01T00:00:00.000Z',
						updatedAt: '2026-01-01T00:00:00.000Z',
					},
				],
				page: 1,
				pageSize: 10,
				totalItems: 1,
				totalPages: 1,
			}),
		});

		const response = await app.request('/api/courses');

		expect(response.status).toBe(200);
		await expect(response.json()).resolves.toMatchObject({ items: [{ id: 'course-001' }], totalItems: 1 });
	});

	it('passes query parameters to the use case', async () => {
		let received: Record<string, string | undefined> = {};
		const app = createRestApp({
			getHealthcheck: async () => ({ status: 'ok', service: 's', projectCode: 'axc', environment: 'test', timestamp: '' }),
			searchCourses: async (input) => {
				received = input;
				return { items: [], page: 1, pageSize: 5, totalItems: 0, totalPages: 0 };
			},
		});

		const response = await app.request('/api/courses?q=ai&modality=online&status=active&tag=security&page=2&pageSize=5&sort=createdAt');

		expect(response.status).toBe(200);
		expect(received).toStrictEqual({
			q: 'ai',
			modality: 'online',
			status: 'active',
			tag: 'security',
			page: '2',
			pageSize: '5',
			sort: 'createdAt',
		});
	});

	it('returns 400 for invalid query parameters', async () => {
		const app = createRestApp({
			getHealthcheck: async () => ({ status: 'ok', service: 's', projectCode: 'axc', environment: 'test', timestamp: '' }),
			searchCourses: async () => {
				throw new CourseCatalogQueryValidationError([{ field: 'pageSize', message: 'pageSize must be an integer between 1 and 50.' }]);
			},
		});

		const response = await app.request('/api/courses?pageSize=100');

		expect(response.status).toBe(400);
		const body = (await response.json()) as { error: { code: string; details: unknown[] } };
		expect(body.error.code).toBe('INVALID_QUERY_PARAMETER');
		expect(body.error.details).toBeInstanceOf(Array);
	});
});
