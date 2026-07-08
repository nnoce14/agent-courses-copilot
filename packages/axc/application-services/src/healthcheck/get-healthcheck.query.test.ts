import { describe, expect, it } from 'vitest';
import { createGetHealthcheckQuery } from './get-healthcheck.query.ts';

describe('createGetHealthcheckQuery', () => {
	it('returns a healthcheck report matching the GET /health contract', async () => {
		const fixedInstant = new Date('2026-06-01T12:00:00.000Z');
		const getHealthcheck = createGetHealthcheckQuery({
			service: 'agentCourses-api',
			projectCode: 'axc',
			environment: 'test',
			clock: () => fixedInstant,
		});

		const report = await getHealthcheck();

		expect(report).toStrictEqual({
			status: 'ok',
			service: 'agentCourses-api',
			projectCode: 'axc',
			environment: 'test',
			timestamp: '2026-06-01T12:00:00.000Z',
		});
	});
});
