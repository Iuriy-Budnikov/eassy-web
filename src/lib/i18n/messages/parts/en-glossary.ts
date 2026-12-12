/**
 * The glossary's own copy: the hub and the
 * Term page labels. Part of `en`, as `glossary`. The terms are data, in
 * $lib/glossary/content.
 */
export default {
	hub: {
		crumb: 'Glossary',
		title: 'Strength training glossary: terms explained — eassy',
		description:
			'Plain definitions of strength training terms, from 1RM, RPE and RIR to progressive overload, deload, HRV and the acute:chronic workload ratio.',
		heading: 'The glossary.',
		lead: 'The words lifters use, in plain language, and how eassy uses the ideas behind them.'
	},
	meta: {
		title: '{term}: what it means — eassy',
		/** The Term page's description, longest first: the definition with this after it, or alone past 160 characters. */
		descriptions: ['{short} What it means in strength training, why it matters, and the related terms.', '{short} What it means in strength training, with related terms.', '{short} What it means in practice.', '{short}']
	},
	/** On a Term page, the link to the Guide that covers it. */
	guide: 'Read the guide: {title}',
	seeAlso: 'Where to use it',
	related: 'Related terms',
	all: 'All terms'
};
