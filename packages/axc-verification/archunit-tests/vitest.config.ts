import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: {
		// archunit's toPassAsync() matcher requires vitest globals.
		globals: true,
		environment: 'node',
		include: ['src/**/*.test.ts'],
		testTimeout: 30_000,
	},
});
