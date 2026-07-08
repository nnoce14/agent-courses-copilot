import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import type React from 'react';

export default function Home(): React.JSX.Element {
	return (
		<Layout
			title="agentCourses (axc)"
			description="A dark software factory for coding agents."
		>
			<main style={{ padding: '3rem 2rem', maxWidth: 780, margin: '0 auto' }}>
				<h1>agentCourses (axc)</h1>
				<p>
					A dark software factory where coding agents build functionality in isolated git worktrees, gated by automated quality, architecture, security, and BDD
					checks.
				</p>
				<p>
					<Link to="/docs/healthcheck">Read the Healthcheck API docs →</Link>
				</p>
			</main>
		</Layout>
	);
}
