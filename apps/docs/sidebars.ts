import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
	docsSidebar: [
		'healthcheck',
		'courses',
		{
			type: 'category',
			label: 'Architecture Decision Records (MADR)',
			items: ['adr/0001-record-architecture-decisions'],
		},
		{
			type: 'category',
			label: 'Requirements Traceability (SRTM)',
			items: ['srtm/software-requirements-traceability-matrix'],
		},
	],
};

export default sidebars;
