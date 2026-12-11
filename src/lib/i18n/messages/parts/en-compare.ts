/**
 * The copy of the /compare/ hub and the Comparison pages (GLOSSARY.md), in
 * English. Part of `en`, as `compare`. `{name}` is the competitor, `{date}`
 * the date its facts were last checked. The facts themselves are data, in
 * $lib/compare. Drafted by Claude for the owner to edit.
 */
export default {
	hub: {
		crumb: 'Compare',
		title: 'eassy compared with other workout apps — eassy',
		description:
			'eassy side by side with Hevy and other workout trackers: price, free plan, Apple Watch logging, Apple Health, data export and privacy, from each app’s own pages.',
		heading: 'eassy, compared.',
		intro: 'How eassy stacks up against other workout trackers, from each app’s own pages. Every fact links to where it’s stated.',
		vs: 'eassy vs {name}',
		/** The Section nav's group of Comparison pages. */
		comparisons: 'eassy vs other apps',
		/** The second list on the hub, of Alternatives pages. */
		alternatives: 'Looking to switch?',
		alternativesTo: '{name} alternatives'
	},
	meta: {
		title: 'eassy vs {name}: workout tracker comparison — eassy',
		description:
			'eassy and {name} side by side: price, free plan, Apple Watch logging, Apple Health, data export and privacy, from each app’s own pages. Last checked {date}.'
	},
	heading: 'eassy vs {name}',
	lead: 'Both log your strength training. Here’s where they differ on price, Apple Watch, your data and privacy, from each app’s own pages.',
	checked: 'Last checked {date}.',
	table: 'eassy and {name}, side by side',
	rows: {
		price: 'Price',
		freePlan: 'Free plan',
		platforms: 'Platforms',
		appleWatch: 'Apple Watch app',
		watchStandalone: 'Logging on the watch without the iPhone',
		appleHealth: 'Apple Health',
		export: 'Data export',
		account: 'Account',
		privacy: 'Where your data lives',
		ads: 'Ads'
	},
	/** The label of a fact's source link; the screen-reader text adds what it's for. */
	source: 'Source',
	sourceFor: 'Source for {app}: {row}',
	unknown: 'Not stated by {name}',
	stronger: 'Where {name} is stronger.',
	different: 'Where eassy is different.',
	/** Under the lists, to the competitor's Alternatives page. */
	alternativesLink: 'Looking for a {name} alternative?',
	method: {
		title: 'How we compared.',
		body: 'Every fact comes from the app’s own website, help pages or App Store listing, linked beside it, and was checked on the date shown. Apps change. If something here is out of date, tell us at <a href="mailto:info@eassy.app">info@eassy.app</a>.'
	}
};
