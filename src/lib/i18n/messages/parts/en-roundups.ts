/**
 * The copy of the Roundups (GLOSSARY.md), in English. Part of `en`, as
 * `roundups`. The ranking and the apps' facts are data, in $lib/compare;
 * `{date}` is when the facts were last checked, `{count}` how many apps are
 * ranked. Drafted by Claude for the owner to edit.
 */
export default {
	/** The /compare/ hub's third list. */
	hub: 'The best apps for…',
	ours: 'Our app',
	disclosure: 'We make eassy, so we put it first. The others are ranked by the criteria below, from each app’s own pages.',
	ranking: 'The ranking.',
	judged: 'How we judged.',
	method: 'Every fact comes from the app’s own website, help pages or App Store listing, linked beside it, and was checked on {date}. Apps change. If something here is out of date, tell us at <a href="mailto:info@eassy.app">info@eassy.app</a>.',
	items: {
		'apple-watch-weightlifting-app': {
			meta: {
				title: 'Best Apple Watch weightlifting apps, compared — eassy',
				description:
					'The best weightlifting apps for Apple Watch, ranked on logging from the wrist, training without the iPhone and price, from each app’s own pages. Last checked {date}.'
			},
			crumb: 'Best Apple Watch weightlifting apps',
			heading: 'The best Apple Watch weightlifting apps.',
			lead: '{count} strength training apps with an Apple Watch app, ranked on how well you can lift with your phone in the locker.',
			criteria: [
				'Sets, reps and rest logged on the watch itself.',
				'A workout you can start and finish with the iPhone left behind.',
				'Heart rate on the wrist while you train.',
				'What you pay to use the watch app.'
			],
			landing: 'More about eassy on Apple Watch'
		},
		'free-workout-tracker': {
			meta: {
				title: 'Best free workout trackers for iPhone, compared — eassy',
				description:
					'The best free workout trackers and gym log apps for iPhone, ranked on what the free version keeps, ads and accounts, from each app’s own pages. Last checked {date}.'
			},
			crumb: 'Best free workout trackers',
			heading: 'The best free workout trackers.',
			lead: '{count} workout trackers you can use without paying, ranked on how much the free version really lets you do.',
			criteria: [
				'Logging that isn’t capped or time-limited.',
				'Your own plans and history kept without paying.',
				'No ads in the free version.',
				'No account needed to start.'
			],
			landing: 'More about eassy as a free workout tracker'
		},
		'gym-app-iphone': {
			meta: {
				title: 'Best gym apps for iPhone, compared — eassy',
				description:
					'The best gym and strength training apps for iPhone, ranked on logging, planning, progression, Apple Watch and price, from each app’s own pages. Last checked {date}.'
			},
			crumb: 'Best gym apps for iPhone',
			heading: 'The best gym apps for iPhone.',
			lead: '{count} strength training apps for iPhone, ranked on how well they log, plan and progress your training.',
			criteria: [
				'Fast set logging on the iPhone.',
				'Plans you can follow and change, and progression from what you lifted.',
				'An Apple Watch app for the gym floor.',
				'What it costs, and what the free version keeps.'
			],
			landing: 'More about eassy'
		}
	}
};
