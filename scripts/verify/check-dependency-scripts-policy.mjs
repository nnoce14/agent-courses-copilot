// Dependency script policy check.
//
// This workspace relies on pnpm's default (since pnpm 10+) behavior of
// blocking dependency lifecycle scripts. Only the packages listed under
// `onlyBuiltDependencies` in pnpm-workspace.yaml are allowed to run install
// scripts. This guard fails fast if that allow-list grows silently (e.g. an
// agent adding a dependency that requires `postinstall` without review).
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const workspaceFile = path.join(repoRoot, 'pnpm-workspace.yaml');

const ALLOWED_BUILT_DEPENDENCIES = new Set(['mongodb-memory-server-core']);

const workspace = parseYaml(readFileSync(workspaceFile, 'utf8'));
const onlyBuiltDependencies = new Set(workspace.onlyBuiltDependencies ?? []);

const unexpected = [...onlyBuiltDependencies].filter((name) => !ALLOWED_BUILT_DEPENDENCIES.has(name));

if (unexpected.length > 0) {
	console.error('[deps:policy] Unexpected entries in pnpm-workspace.yaml "onlyBuiltDependencies":');
	for (const name of unexpected) {
		console.error(`  - ${name}`);
	}
	console.error('[deps:policy] Review and explicitly allow-list new build-script dependencies in scripts/verify/check-dependency-scripts-policy.mjs.');
	process.exit(1);
}

console.log(`[deps:policy] OK — ${onlyBuiltDependencies.size} package(s) allow-listed for install scripts, all reviewed.`);
