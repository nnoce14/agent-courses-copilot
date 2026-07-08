import type { Clock } from './clock.ts';
import type { Environment } from './environment.ts';

/**
 * `"ok"` is the only status the minimal scaffold reports today. The union is
 * kept open here so future work (e.g. degraded-dependency states) can extend
 * it without a breaking contract change to consumers of this type.
 */
export type HealthStatus = 'ok';

/**
 * Shape of the `GET /health` response contract. Reused across the REST layer,
 * README, docs site, and Serenity/Cucumber acceptance tests so the contract
 * only needs to be defined once.
 */
export interface HealthReport {
	readonly status: HealthStatus;
	readonly service: string;
	readonly projectCode: string;
	readonly environment: Environment;
	readonly timestamp: string;
}

export interface CreateHealthReportOptions {
	readonly service: string;
	readonly projectCode: string;
	readonly environment: Environment;
	readonly clock: Clock;
}

/**
 * Pure domain factory producing the current health report. Contains no I/O
 * and no framework dependencies, so it can be exercised directly from unit
 * tests and from the REST layer alike.
 */
export function createHealthReport(options: CreateHealthReportOptions): HealthReport {
	return {
		status: 'ok',
		service: options.service,
		projectCode: options.projectCode,
		environment: options.environment,
		timestamp: options.clock().toISOString(),
	};
}
