// Prepares the `deploy/` directory produced by rolldown into a
// self-contained Azure Functions v4 "Run From Package" artifact, then zips it
// to `dist/agentCourses-api.zip`.
//
// This intentionally shells out to the system `zip` CLI rather than adding a
// zip-writing dependency, keeping the build's dependency footprint small.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const apiDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const deployDir = path.join(apiDir, 'deploy');
const distDir = path.join(apiDir, 'dist');
const zipPath = path.join(distDir, 'agentCourses-api.zip');

if (!existsSync(deployDir)) {
	console.error(`Expected rolldown output at ${deployDir}. Run "pnpm run build:bundle" first.`);
	process.exit(1);
}

mkdirSync(distDir, { recursive: true });

copyFileSync(path.join(apiDir, 'host.json'), path.join(deployDir, 'host.json'));

const appPackageJson = JSON.parse(readFileSync(path.join(apiDir, 'package.json'), 'utf8'));
const deployPackageJson = {
	name: appPackageJson.name,
	version: appPackageJson.version,
	private: true,
	type: 'module',
	main: 'index.js',
};
writeFileSync(path.join(deployDir, 'package.json'), `${JSON.stringify(deployPackageJson, null, 2)}\n`);

if (existsSync(zipPath)) {
	rmSync(zipPath);
}

const result = spawnSync('zip', ['-r', zipPath, '.'], { cwd: deployDir, stdio: 'inherit' });
if (result.status !== 0) {
	console.error('Failed to create deploy zip. Is the "zip" CLI installed?');
	process.exit(result.status ?? 1);
}

console.log(`Created ${path.relative(apiDir, zipPath)}`);
