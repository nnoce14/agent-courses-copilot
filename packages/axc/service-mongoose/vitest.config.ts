import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		environment: 'node',
		include: ['src/**/*.test.ts'],
		// This package is an extension point (MongoDB/Mongoose adapter) with no
		// deployed callers yet. Allow an empty suite until a consumer requires
		// unit coverage for the adapter behavior.
		passWithNoTests: true,
		coverage: {
			provider: 'v8',
			reporter: ['text', 'lcov'],
		},
	},
});
