module.exports = {
	globDirectory: './',
	globPatterns: [
		'**/*.{html,js,png,json}'
	],
	swDest: 'sw.js',
	ignoreURLParametersMatching: [
		/^utm_/,
		/^fbclid$/
	]
};