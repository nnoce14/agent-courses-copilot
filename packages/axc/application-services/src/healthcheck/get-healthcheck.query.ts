import { type Clock, createHealthReport, type Environment, type HealthReport, systemClock } from '@axc/domain';

export interface GetHealthcheckDependencies {
	readonly service: string;
	readonly projectCode: string;
	readonly environment: Environment;
	readonly clock?: Clock;
}

/**
 * A use case is a zero-argument (or command-argument) async function. Keeping
 * this as a plain function type—rather than a class—makes it trivial for the
 * REST layer to inject and for tests to stub.
 */
export type GetHealthcheckQuery = () => Promise<HealthReport>;

/**
 * Composition factory: wires the domain's `createHealthReport` into a
 * callable use case. `apps/api` (the composition root) constructs this once
 * and injects it into `@axc/rest`.
 */
export function createGetHealthcheckQuery(dependencies: GetHealthcheckDependencies): GetHealthcheckQuery {
	const clock = dependencies.clock ?? systemClock;

	return async function getHealthcheck(): Promise<HealthReport> {
		return createHealthReport({
			service: dependencies.service,
			projectCode: dependencies.projectCode,
			environment: dependencies.environment,
			clock,
		});
	};
}
