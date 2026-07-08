/**
 * Azure Functions v4 (programmatic model) entrypoint. Registers the Hono app
 * built by the composition root as a single catch-all HTTP trigger via
 * `@marplex/hono-azurefunc-adapter`, so every Hono route (including
 * `GET /health`) is reachable through the Azure Functions host.
 *
 * The default Azure Functions route prefix (`/api`) is disabled in
 * `host.json` (`extensions.http.routePrefix: ""`) so the contract path
 * `GET /health` matches exactly across local dev, docs, and acceptance tests.
 */
import { app as azureFunctionsApp } from '@azure/functions';
import { azureHonoHandler } from '@marplex/hono-azurefunc-adapter';
import { createApp } from '../app.ts';

const honoApp = createApp();

azureFunctionsApp.http('httpTrigger', {
	methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
	authLevel: 'anonymous',
	route: '{*proxy}',
	handler: azureHonoHandler(honoApp.fetch),
});
