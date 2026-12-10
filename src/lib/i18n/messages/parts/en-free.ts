/**
 * The Free workout tracker Feature landing's copy in English (GLOSSARY.md:
 * Feature landing). Part of `en`, as `free`. Drafted by Claude for the owner
 * to edit. Price and privacy claims stay within what the homepage and the
 * privacy policy say: free to download and use, no subscription, in-app
 * purchases, ads or account, data on the iPhone. No promise about the future.
 */
export default {
	meta: {
		title: 'Free workout tracker for iPhone and Apple Watch — eassy',
		description:
			'A free workout tracker and gym log for iPhone and Apple Watch: no subscription, no in-app purchases, no ads and no account. Log every set, follow templates and see your progress.',
		ldDescription:
			'A free workout tracker and gym log app for iPhone and Apple Watch, with no subscription, in-app purchases, ads or account.'
	},
	/** Heads its tile and footer link. */
	name: 'Free workout tracker',
	summary: 'Everything in eassy is free. No subscription, no ads, no account.',
	/** The line linking to it from the homepage's Privacy section. */
	link: 'More about eassy as a free workout tracker',
	eyebrow: 'Free workout tracker',
	title: 'A free workout tracker. All of it.',
	lead: 'eassy is free to download and use, with <strong>no subscription, no in-app purchases, no ads and no account</strong>. Every feature on this site is in the free app.',
	included: {
		title: 'What’s included.',
		/** By id; the order and links are set by the page. */
		items: {
			logging: {
				name: 'Logging on iPhone and Apple Watch',
				body: 'Weight, reps and rest for every set, from either device, with a Live Activity on your Lock Screen.'
			},
			templates: {
				name: 'Templates',
				body: 'Start from more than 1,100 workout templates or build your own, supersets included.'
			},
			exercises: {
				name: 'Exercise library',
				body: 'More than 1,700 exercises to build your workouts from.'
			},
			progression: {
				name: 'Smart Progression',
				body: 'Your next weights and reps, set from what you actually lifted.'
			},
			readiness: {
				name: 'Training Readiness',
				body: 'A daily recovery score from sleep, HRV, resting heart rate and training load.'
			},
			balance: {
				name: 'Training Balance',
				body: 'Your last week of training against the six weeks before it.'
			},
			trends: {
				name: 'Trends',
				body: 'Load, volume, duration and energy by week, month or year.'
			},
			health: {
				name: 'Apple Health',
				body: 'Workouts saved to Apple Health, and sleep and heart data read only with your permission.'
			}
		}
	},
	faq: [
		{
			q: 'Is eassy really free?',
			a: 'Yes. It’s free to download and use, with no subscription, no in-app purchases and no ads. Every feature, on iPhone and Apple Watch, is in the free app.'
		},
		{
			q: 'Do I need an account?',
			a: 'No. There’s no sign-up. Your workout history, templates and profile live on your iPhone.'
		},
		{
			q: 'Can I use it without an Apple Watch?',
			a: 'Yes. eassy works fully on iPhone. Apple Watch adds logging from the wrist and keeps your session in sync.'
		},
		{
			q: 'Where is my data stored?',
			a: 'On your iPhone. eassy doesn’t sync to iCloud or an eassy cloud, and we never receive a copy. Apple Health is read only with your permission.'
		},
		{
			q: 'Can I log my own program?',
			a: 'Yes. Build templates with your own exercises, sets, reps and supersets, and reuse them whenever you train.'
		}
	]
};
