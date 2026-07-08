module.exports = {
	// Enable Turborepo delegation in Portless so `dev`/`dev:worktree` task
	// ordering keeps following turbo.json while Portless manages the trusted
	// local HTTPS routes needed for parallel git-worktree development.
	turbo: true,
};
