import type { GetHealthcheckQuery } from '@axc/application-services';
import type { Hono } from 'hono';

export function registerHealthcheckRoute(app: Hono, getHealthcheck: GetHealthcheckQuery): void {
	app.get('/health', async (c) => {
		const report = await getHealthcheck();
		return c.json(report, 200);
	});
}
