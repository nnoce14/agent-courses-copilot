import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		environment: 'node',
		include: ['src/**/*.test.ts'],
		// This package currently only declares extension-point port interfaces
		// (see src/data-store-ping.ts). Allow an empty suite until a concrete
		// implementation needs unit coverage.
		passWithNoTests: true,
		coverage: {
			provider: 'v8',
			reporter: ['text', 'lcov'],
		},
	},
});
