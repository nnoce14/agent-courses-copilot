/**
 * Rolldown bundler configuration for @apps/api.
 *
 * Produces two self-contained ESM bundles:
 *  - dist/server.js   — the documented local runtime (@hono/node-server),
 *                        used by `pnpm run start`.
 *  - deploy/index.js  — the Azure Functions v4 entrypoint, zipped by
 *                        `scripts/create-deploy-zip.mjs` into a
 *                        "Run From Package" compatible artifact.
 */
/// <reference types="node" />
import { defineConfig } from 'rolldown';

const nodeBuiltinExternals = [/^node:/];

export default defineConfig([
	{
		input: 'src/server.ts',
		platform: 'node',
		external: nodeBuiltinExternals,
		output: {
			dir: 'dist',
			format: 'esm',
			entryFileNames: 'server.js',
		},
	},
	{
		input: 'src/functions/http-trigger.ts',
		platform: 'node',
		external: nodeBuiltinExternals,
		output: {
			dir: 'deploy',
			format: 'esm',
			entryFileNames: 'index.js',
		},
	},
]);
