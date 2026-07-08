import type * as Preset from '@docusaurus/preset-classic';
import type { Config } from '@docusaurus/types';

const config: Config = {
	title: 'agentCourses (axc)',
	tagline: 'A dark software factory: coding agents build in isolated worktrees, every output is gated.',
	url: 'https://axc.localhost',
	baseUrl: '/',
	organizationName: 'agentCourses',
	projectName: 'agentCourses',
	onBrokenLinks: 'throw',
	markdown: {
		hooks: {
			onBrokenMarkdownLinks: 'warn',
		},
	},
	i18n: {
		defaultLocale: 'en',
		locales: ['en'],
	},
	presets: [
		[
			'classic',
			{
				docs: {
					sidebarPath: './sidebars.ts',
				},
				blog: false,
				theme: {
					customCss: './src/css/custom.css',
				},
			} satisfies Preset.Options,
		],
	],
	themeConfig: {
		navbar: {
			title: 'agentCourses (axc)',
			items: [{ type: 'doc', docId: 'healthcheck', position: 'left', label: 'API Docs' }],
		},
	} satisfies Preset.ThemeConfig,
};

export default config;
