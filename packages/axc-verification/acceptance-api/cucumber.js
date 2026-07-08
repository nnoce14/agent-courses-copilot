export default {
	paths: ['features/**/*.feature'],
	import: ['src/support/*.ts', 'src/step-definitions/*.ts'],
	format: ['@serenity-js/cucumber', 'progress-bar'],
	formatOptions: {
		snippetInterface: 'async-await',
	},
	publishQuiet: true,
};
