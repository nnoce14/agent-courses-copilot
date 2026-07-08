import { describe, expect, it } from 'vitest';
import { createHealthReport } from './health-report.ts';

describe('createHealthReport', () => {
	it('produces the GET /health contract shape with an "ok" status', () => {
		const fixedInstant = new Date('2026-01-01T00:00:00.000Z');

		const report = createHealthReport({
			service: 'agentCourses-api',
			projectCode: 'axc',
			environment: 'test',
			clock: () => fixedInstant,
		});

		expect(report).toStrictEqual({
			status: 'ok',
			service: 'agentCourses-api',
			projectCode: 'axc',
			environment: 'test',
			timestamp: '2026-01-01T00:00:00.000Z',
		});
	});

	it('derives the timestamp from the injected clock on every call', () => {
		let calls = 0;
		const clock = () => {
			calls += 1;
			return new Date(2026, 0, calls);
		};

		const first = createHealthReport({ service: 's', projectCode: 'axc', environment: 'local', clock });
		const second = createHealthReport({ service: 's', projectCode: 'axc', environment: 'local', clock });

		expect(first.timestamp).not.toBe(second.timestamp);
		expect(calls).toBe(2);
	});
});
