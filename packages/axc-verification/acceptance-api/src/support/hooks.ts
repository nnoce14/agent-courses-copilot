import { AfterAll, BeforeAll } from '@cucumber/cucumber';
import { startTestServer, type TestServer } from './test-server.ts';

let server: TestServer | undefined;

export function currentBaseUrl(): string {
	if (!server) {
		throw new Error('Test server has not started yet — this should only be called from step definitions.');
	}
	return server.baseUrl;
}

BeforeAll(async () => {
	server = await startTestServer();
});

AfterAll(async () => {
	await server?.stop();
	server = undefined;
});
