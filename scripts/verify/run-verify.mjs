// Orchestrates the full "verify" quality gate:
//   dependency script policy -> biome -> TypeScript compilation -> knip ->
//   @e18e/cli -> architecture tests -> unit/integration tests ->
//   Serenity/Cucumber acceptance tests -> pnpm audit -> Snyk
//
// Each step runs to completion (even after a failure) so a single run
// surfaces every gate's status; the process exits non-zero if any blocking
// step failed. Snyk is special-cased: see scripts/verify/run-snyk.mjs — it is
// always attempted, but reports SKIPPED (exit 0) rather than failing when
// credentials are unavailable in this environment.
import { spawnSync } from 'node:child_process';

const steps = [
	{ name: 'Dependency script policy', command: 'node', args: ['scripts/verify/check-dependency-scripts-policy.mjs'] },
	{ name: 'Biome format check', command: 'pnpm', args: ['run', 'format:check'] },
	{ name: 'Biome lint', command: 'pnpm', args: ['run', 'lint'] },
	{ name: 'TypeScript compilation (build)', command: 'pnpm', args: ['run', 'build'] },
	{ name: 'Knip (unused code/deps)', command: 'pnpm', args: ['run', 'knip'] },
	{ name: '@e18e/cli analyze', command: 'pnpm', args: ['run', 'e18e'] },
	{ name: 'Architecture fitness tests', command: 'pnpm', args: ['run', 'test:arch'] },
	{ name: 'Unit/integration tests', command: 'pnpm', args: ['run', 'test:unit'] },
	{ name: 'Serenity/Cucumber acceptance tests', command: 'pnpm', args: ['run', 'test:acceptance'] },
	{ name: 'pnpm audit', command: 'pnpm', args: ['run', 'audit'] },
	{ name: 'Snyk (SKIPPED/non-blocking if unauthenticated)', command: 'pnpm', args: ['run', 'snyk'] },
];

const results = [];

for (const step of steps) {
	console.log(`\n=== ${step.name} ===`);
	const result = spawnSync(step.command, step.args, { stdio: 'inherit', shell: process.platform === 'win32' });
	const passed = (result.status ?? 1) === 0;
	results.push({ name: step.name, passed, status: result.status });
}

console.log('\n=== verify summary ===');
for (const result of results) {
	console.log(`${result.passed ? '✔' : '✘'} ${result.name}`);
}

const failed = results.filter((result) => !result.passed);
if (failed.length > 0) {
	console.error(`\n[verify] FAILED: ${failed.length} gate(s) did not pass.`);
	process.exit(1);
}

console.log('\n[verify] All gates passed.');
