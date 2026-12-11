/**
 * The homepage's copy in English, by section in page order (GLOSSARY.md names
 * them). Part of `en`, as `home`.
 *
 * Strings carrying `<strong>` or `<a>` are rendered as HTML; `{placeholders}`
 * are filled in by the page, so a translation can move them.
 */
export default {
	meta: {
		title: 'eassy — Less app. More training.',
		description:
			'Free strength tracking for iPhone and Apple Watch. Log your workouts, understand your readiness, and see your progress over time. No account required.',
		/** og: and twitter: descriptions, shorter than the page's own. */
		share: 'Free, minimal strength tracking for iPhone and Apple Watch.',
		ldDescription:
			'A strength workout tracker for iPhone and Apple Watch with Training Readiness, Smart Progression, workout templates, and Apple Health integration.'
	},

	hero: {
		/** The badge over the headline. */
		badge: 'Free for iPhone and Apple Watch',
		title: ['Every rep.', 'On your wrist.'],
		alt: 'eassy on Apple Watch Ultra mid-workout: set 2 of Dumbbell Incline Bench Press is started, finished, logged at 10 reps of 60 lb, and the rest timer starts.',
		pricing: [
			'Free on the App Store for iPhone and Apple Watch.',
			'No account. Your data stays on your iPhone.'
		]
	},

	highlights: {
		title: 'Get the highlights.',
		label: 'Highlights',
		tablist: 'Highlights tablist',
		play: 'Play Highlights gallery',
		pause: 'Pause Highlights gallery',
		replay: 'Replay Highlights gallery',
		/** By card art. `{accent}` is set in the accent colour. */
		cards: {
			wrist: {
				name: 'Log from your wrist',
				caption: 'Log every set from your wrist. Weight, reps and rest on Apple Watch, with {accent}.',
				accent: 'your heart rate live',
				alt: 'A lifter mid kettlebell swing in a black-and-white gym, an Apple Watch Ultra with a red loop band on his wrist.'
			},
			readiness: {
				name: 'Training Readiness',
				caption:
					'{accent} turns sleep, HRV, resting heart rate and recent load into one daily score.',
				accent: 'Training Readiness',
				alt: 'iPhone showing eassy’s Today screen at 83% High Readiness, with Hydration and Training Balance below.'
			},
			workout: {
				name: 'A whole workout on the wrist',
				caption: 'Pick a template, log every set, see the summary. {accent}.',
				accent: 'The whole workout runs on Apple Watch',
				alt: 'Three Apple Watch Ultra screens from one eassy workout: the template list, the next set of Barbell Bench Press, and the finished workout summary.'
			},
			'next-set': {
				name: 'Next set',
				caption: 'Your next set waits on your wrist, weight and reps ready. {accent}.',
				accent: 'One tap logs it',
				alt: 'A lifter resting his forearm on a barbell between sets, an Apple Watch Ultra on his wrist showing the next set of Barbell Bench Press in eassy.'
			},
			progression: {
				name: 'Smart Progression',
				caption: '{accent} suggests small, sensible increases in weight or reps when you’ve earned them.',
				accent: 'Smart Progression',
				alt: 'iPhone showing a Smart Progression suggestion of +5 lb on Barbell Bent Over Row, 8 reps at 140 lb. The first set is ticked on iPhone and, at the same moment, logged on Apple Watch Ultra beside it, where the rest timer starts.'
			},
			effort: {
				name: 'Effort',
				caption: 'Rate how hard it felt when you finish. {accent} with the workout.',
				accent: 'Your effort is saved to Apple Health',
				alt: 'Two Apple Watch Ultras after a workout, angled toward each other: the Add Effort picker stepping from 5, Somewhat Hard, up to 7 and down to 3, and the workout summary with its Add Effort button.'
			},
			balance: {
				name: 'Training Balance',
				caption: '{accent} shows when you’re in the productive range — or pushing too hard.',
				accent: 'Training Balance',
				alt: 'iPhone showing Training Balance at 0.88, in the sweet spot, with a seven-day chart inside the optimal band.'
			}
		}
	},

	closer: {
		title: 'Take a closer look.',
		/** The line under the viewer linking to the Apple Watch Feature landing. */
		more: 'More about eassy on Apple Watch',
		label: 'Moments of a workout',
		/** By stop; `label` is the closed pill, `title` and `body` the open one. */
		stops: {
			start: {
				label: 'Start',
				title: 'Pick today’s workout.',
				body: 'Your templates sync from iPhone, favourites first. Tap one and you’re training, with your phone still in your bag.',
				alt: 'The template list on Apple Watch Ultra scrolling: Back & Biceps and Chest & Triceps Strength under Favourites.'
			},
			set: {
				label: 'Set',
				title: 'Every set, one tap.',
				body: 'The next set waits with its weight and reps. Adjust either on the wrist, then mark it done.',
				alt: 'A set on Apple Watch Ultra: Dumbbell Incline Bench Press, set 2 at 10 reps and 60 lb, started and confirmed.'
			},
			rest: {
				label: 'Rest',
				title: 'Rest, timed.',
				body: 'The rest timer starts the moment a set is logged, beside your heart rate.',
				alt: 'On Apple Watch Ultra the set is ticked off and the rest timer starts counting, beside a heart rate of 134.'
			},
			effort: {
				label: 'Effort',
				title: 'Rate how hard it felt.',
				body: 'Add an effort score after the workout. It’s saved to Apple Health alongside the workout itself.',
				alt: 'The Add Effort picker on Apple Watch Ultra stepping from 5, Somewhat Hard, up to 7 and down to 3.'
			},
			summary: {
				label: 'Done',
				title: 'See what you did.',
				body: 'Time, energy, exercises, sets and volume the moment you finish — and the workout is already on its way to your iPhone.',
				alt: 'The post-workout summary on Apple Watch Ultra scrolling through time, energy, exercises, sets and volume.'
			}
		}
	},

	/** The lines of the three Atmosphere breaks, in page order. */
	atmosphere: {
		recovery: 'Recovery is part of the program.',
		progress: 'Every set counts toward the next.',
		close: 'Show up. eassy does the rest.'
	},

	readiness: {
		eyebrow: 'Training Readiness',
		title: 'Train by how you’ve recovered.',
		lead: 'Some days are for a new best, some are for holding steady. <strong>Training Readiness turns your recovery into one daily score</strong>, so you know which day it is before the first set.',
		alt: 'The eassy Today screen on iPhone at 83% High Readiness; the ⓘ button opens Training Readiness Levels, from Prime above 95% down to Low, and it closes again.',
		/** Under the count of signals. */
		stat: 'signals in one score, every day',
		signals: [
			{
				name: 'Sleep, HRV and resting heart rate.',
				body: 'Read from Apple Health and compared with your own normal over the preceding weeks, not a population average.'
			},
			{
				name: 'Recent training load.',
				body: 'What your last sessions asked of you, from the workouts you log in eassy.'
			},
			{
				name: 'It changes the plan.',
				body: 'On a low-readiness day Smart Progression holds your targets instead of pushing you.'
			},
			{
				name: 'No guessing.',
				body: 'Until there’s enough history to compare against, eassy shows that it’s building your baseline rather than inventing a score.'
			}
		],
		note: 'Readiness needs Apple Health access and works best with Apple Watch. Without them, eassy still logs and plans your training.'
	},

	progress: {
		eyebrow: 'Progress',
		title: 'Strength you can read.',
		lead: 'Every set you log adds to the picture. <strong>eassy turns it into what to do next</strong> — more weight, more reps, or the same again until you’re ready.',
		/** By row; `strong` closes the paragraph in white. */
		features: {
			progression: {
				eyebrow: 'Smart Progression',
				title: 'Add weight when you’ve earned it.',
				body: 'After five logged workouts, eassy starts suggesting small, sensible increases in weight or reps from what you actually lifted. It holds steady after a long break or on a low-readiness day.',
				strong: 'You always decide.',
				alt: 'An eassy workout on iPhone: Barbell Bent Over Row at 140 lb with a Smart Progression note, +5 lb because you hit your target last time; tapping it opens the explanation.'
			},
			balance: {
				eyebrow: 'Training Balance',
				title: 'Know when to push, hold, or recover.',
				body: 'Training Balance compares your recent load with the workload your body has adapted to, and shows whether you’re Optimal, Detraining, or at higher risk.',
				strong: 'The trend, not the day.',
				alt: 'The Training Balance screen on iPhone: a finger walks the seven-day chart day by day, from 1.17 up to 1.28 and down to 0.88 inside the optimal band.'
			},
			trends: {
				eyebrow: 'Trends',
				title: 'Progress, without the noise.',
				body: 'Load, volume, duration and energy by week, month or year, each set beside the period before it. Workouts from Apple Health fill in the rest.',
				strong: 'Zoom out without losing the thread.',
				alt: 'The Trends screen on iPhone by month: volume, duration, energy and training load tapped in turn, the chart redrawing for each against the month before.'
			}
		}
	},

	stats: {
		title: ['Everything you need to train.', 'Nothing you don’t.'],
		/** A floored count: "1,100+". */
		atLeast: '{n}+',
		/** The price, as a figure. */
		price: '$0',
		templates: 'workout templates to start from',
		exercises: 'exercises in the library',
		free: 'to download and use',
		accounts: 'accounts to create'
	},

	privacy: {
		eyebrow: 'Privacy',
		title: 'Your training stays yours.',
		lead: 'There’s no account and no sign-up. <strong>Your workout history, templates and profile live on your iPhone</strong> — not in an eassy cloud, and we never receive a copy. Apple Health is read only with your permission, and the small amount of anonymous usage data the app sends never includes your health data or workout names. You can switch it off.',
		link: 'Read the privacy policy'
	},

	faq: {
		title: 'Questions? Answers.',
		groups: [
			{
				title: 'Before you download',
				items: [
					{ q: 'How much does eassy cost?', a: 'eassy is free to download and use.' },
					{
						q: 'Do I need an Apple Watch?',
						a: 'No. eassy works fully on iPhone. Apple Watch adds wrist-based workout tracking and keeps your session in sync.'
					},
					{ q: 'Do I need to create an account?', a: 'No. There is no sign-up or account required.' }
				]
			},
			{
				title: 'Your first week',
				items: [
					{
						q: 'What is Training Readiness?',
						a: 'A daily score that combines your recent training load, sleep, HRV, and resting heart rate to show how ready you are to train.'
					},
					{
						q: 'What is Training Balance?',
						a: 'It shows how your recent training load compares with the workload your body has adapted to — helping you see when you’re in a productive range or pushing too hard.'
					},
					{
						q: 'Does eassy automatically increase my weights?',
						a: 'Smart Progression can suggest small increases in weight or reps based on your previous workouts. You always stay in control.'
					},
					{
						q: 'Can I use my own workout plans?',
						a: 'Yes. Create your own templates, edit exercises, sets and reps, build supersets, and reuse them whenever you train.'
					}
				]
			},
			{
				title: 'Your data',
				items: [
					{
						q: 'Does eassy work with Apple Health?',
						a: 'Yes. eassy can import workouts and use permitted health data to power features like Readiness, heart-rate charts, and Training Balance.'
					},
					{
						q: 'Where is my data stored?',
						a: 'Your workout and health data stays on your device. eassy does not require cloud storage or an account to work.'
					}
				]
			}
		],
		more: 'Anything else? <a href="{support}">Visit support</a>.'
	},

	cta: {
		/** The giant link to the App Store: at rest, then on hover. */
		big: ['Get eassy', 'It’s free'],
		title: ['Less app.', 'More training.'],
		lead: 'Free on the App Store for iPhone and Apple Watch.',
		meta: 'No account. Your data stays on your iPhone.'
	}
};
