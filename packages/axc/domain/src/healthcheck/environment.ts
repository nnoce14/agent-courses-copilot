/**
 * Deployment environment the service is running in. Extend this union as new
 * environments are introduced (e.g. "staging").
 */
export type Environment = 'local' | 'test' | 'production';

const ENVIRONMENTS: ReadonlySet<Environment> = new Set(['local', 'test', 'production']);

export function isEnvironment(value: string): value is Environment {
	return ENVIRONMENTS.has(value as Environment);
}
