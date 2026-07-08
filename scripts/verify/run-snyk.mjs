// Runs Snyk as part of `pnpm run verify`.
//
// Per project policy, Snyk must always be *attempted*. If the Snyk CLI is
// missing or unauthenticated in this environment, we report it as SKIPPED /
// NON-BLOCKING (rather than failing the whole verify pipeline, and rather
// than silently doing nothing) so the reason is always visible in the
// verify output. Once credentials are available (`snyk auth` or
// SNYK_TOKEN), this same command becomes a normal, blocking gate.
import { spawnSync } from 'node:child_process';

function commandExists(command) {
	const result = spawnSync(command, ['--version'], { stdio: 'ignore' });
	return result.status === 0;
}

if (!commandExists('snyk')) {
	console.warn('[snyk] SKIPPED (non-blocking): the "snyk" CLI is not installed in this environment.');
	console.warn('[snyk] Install it and run `snyk auth` (or set SNYK_TOKEN) to make this gate blocking.');
	process.exit(0);
}

const test = spawnSync('snyk', ['test', '--all-projects'], { stdio: 'inherit' });

if (test.status === 2 || test.error) {
	// Exit code 2 from `snyk test` means Snyk itself failed to run (e.g. no
	// authentication), as distinct from exit code 1 (vulnerabilities found,
	// which SHOULD fail verify). Auth/config failures are reported as
	// SKIPPED / NON-BLOCKING for this scaffold; vulnerability findings are not.
	console.warn('[snyk] SKIPPED (non-blocking): "snyk test" could not run (likely missing authentication).');
	console.warn('[snyk] Run `snyk auth` (or set SNYK_TOKEN) to make this gate blocking.');
	process.exit(0);
}

process.exit(test.status ?? 1);
