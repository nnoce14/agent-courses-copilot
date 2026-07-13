import { describe, expect, it } from 'vitest';
import { createApp } from './app.ts';

describe('composition root: createApp', () => {
	it('wires @axc/rest to real application-services and serves GET /health', async () => {
		const app = createApp();

		const response = await app.request('/health');
		const body = (await response.json()) as Record<string, unknown>;

		expect(response.status).toBe(200);
		expect(body).toMatchObject({
			status: 'ok',
			service: 'agentCourses-api',
			projectCode: 'axc',
		});
		expect(typeof body['timestamp']).toBe('string');
		expect(() => new Date(body['timestamp'] as string).toISOString()).not.toThrow();
	});

	it('wires GET /api/courses to the in-memory course fixture repository', async () => {
		const app = createApp();

		const response = await app.request('/api/courses');
		const body = (await response.json()) as { items: unknown[]; totalItems: number; totalPages: number };

		expect(response.status).toBe(200);
		expect(body.items).toBeInstanceOf(Array);
		expect(body.totalItems).toBeGreaterThanOrEqual(12);
		expect(body.totalPages).toBeGreaterThanOrEqual(1);
	});
});
