/**
 * Documented local runtime mode: a plain Node.js HTTP server via
 * `@hono/node-server`. Used by `pnpm run dev` (via portless + hot reload) and
 * `pnpm run start` (against the compiled `dist/` output).
 *
 * This does not require the Azure Functions Core Tools (`func`) to be
 * installed. The Azure Functions v4-compatible package produced by
 * `pnpm run build` (see `src/functions/http-trigger.ts` and
 * `scripts/create-deploy-zip.mjs`) can additionally be run with
 * `func start --script-root deploy/` if Core Tools are available.
 */
import { serve } from '@hono/node-server';
import { createApp } from './app.ts';

const port = Number(process.env['PORT'] ?? 7071);
const app = createApp();

serve({ fetch: app.fetch, port }, (info) => {
	console.log(`agentCourses-api listening on http://localhost:${info.port}`);
});
