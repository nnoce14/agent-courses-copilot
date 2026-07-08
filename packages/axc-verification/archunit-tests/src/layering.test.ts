/**
 * Architecture fitness tests enforcing the layering rules documented in
 * packages/axc/README.md:
 *
 *   domain  <-  application-services  <-  rest
 *   domain  <-  persistence  <-  service-mongoose
 *
 * `files()` is pointed at a repository-root tsconfig
 * (tsconfig.archunit.json) so it can see every workspace package's sources.
 * Folder patterns are therefore repo-root-relative, not relative to this
 * package's own location.
 */
import path from 'node:path';
import { projectFiles } from 'archunit';
import { describe, expect, it } from 'vitest';

const ROOT_TSCONFIG = path.resolve(import.meta.dirname, '../../../../tsconfig.archunit.json');
const files = () => projectFiles(ROOT_TSCONFIG);

const DOMAIN = 'packages/axc/domain/src/**';
const APPLICATION_SERVICES = 'packages/axc/application-services/src/**';
const REST = 'packages/axc/rest/src/**';
const PERSISTENCE = 'packages/axc/persistence/src/**';
const SERVICE_MONGOOSE = 'packages/axc/service-mongoose/src/**';
const APPS_API = 'apps/api/src/**';

describe('axc layering: domain', () => {
	it('does not depend on rest', async () => {
		const rule = files().inFolder(DOMAIN).shouldNot().dependOnFiles().inFolder(REST);
		await expect(rule).toPassAsync();
	});

	it('does not depend on application-services', async () => {
		const rule = files().inFolder(DOMAIN).shouldNot().dependOnFiles().inFolder(APPLICATION_SERVICES);
		await expect(rule).toPassAsync();
	});

	it('does not depend on service-mongoose', async () => {
		const rule = files().inFolder(DOMAIN).shouldNot().dependOnFiles().inFolder(SERVICE_MONGOOSE);
		await expect(rule).toPassAsync();
	});

	it('does not depend on the composition root (apps/api)', async () => {
		const rule = files().inFolder(DOMAIN).shouldNot().dependOnFiles().inFolder(APPS_API);
		await expect(rule).toPassAsync();
	});

	it('has no import cycles', async () => {
		const rule = files().inFolder(DOMAIN).should().haveNoCycles();
		await expect(rule).toPassAsync();
	});
});

describe('axc layering: application-services', () => {
	it('does not depend on rest', async () => {
		const rule = files().inFolder(APPLICATION_SERVICES).shouldNot().dependOnFiles().inFolder(REST);
		await expect(rule).toPassAsync();
	});

	it('does not depend on service-mongoose', async () => {
		const rule = files().inFolder(APPLICATION_SERVICES).shouldNot().dependOnFiles().inFolder(SERVICE_MONGOOSE);
		await expect(rule).toPassAsync();
	});

	it('does not depend on the composition root (apps/api)', async () => {
		const rule = files().inFolder(APPLICATION_SERVICES).shouldNot().dependOnFiles().inFolder(APPS_API);
		await expect(rule).toPassAsync();
	});
});

describe('axc layering: persistence', () => {
	it('does not depend on rest', async () => {
		const rule = files().inFolder(PERSISTENCE).shouldNot().dependOnFiles().inFolder(REST);
		await expect(rule).toPassAsync();
	});

	it('does not depend on application-services', async () => {
		const rule = files().inFolder(PERSISTENCE).shouldNot().dependOnFiles().inFolder(APPLICATION_SERVICES);
		await expect(rule).toPassAsync();
	});
});

describe('axc layering: rest', () => {
	it('does not depend on service-mongoose', async () => {
		const rule = files().inFolder(REST).shouldNot().dependOnFiles().inFolder(SERVICE_MONGOOSE);
		await expect(rule).toPassAsync();
	});

	it('does not depend on the composition root (apps/api)', async () => {
		const rule = files().inFolder(REST).shouldNot().dependOnFiles().inFolder(APPS_API);
		await expect(rule).toPassAsync();
	});
});
