import type { Preset } from './lift-set.svelte';

export const ONE_REP_MAX_PATH = '/tools/one-rep-max-calculator';

/** The main One rep max calculator's starting set: 225 lb / 100 kg for 5. */
export const MAIN_PRESET: Preset = { lb: 225, kg: 100 };

/**
 * A Lift variant (GLOSSARY.md): the One rep max calculator set up for one
 * lift and written for that lift's own search. Copy drafted by Claude for the
 * owner to edit.
 */
export type Lift = {
	slug: 'bench' | 'squat' | 'deadlift';
	/** As the lift is written in copy and breadcrumbs. */
	name: string;
	/** As it appears on the pills. */
	short: string;
	path: string;
	title: string;
	description: string;
	/** Two lines, Apple-style. */
	claim: [string, string];
	lead: string;
	/** Round "plate" numbers people search for, for 5 reps. */
	preset: Preset;
	testing: { title: string; intro: string; steps: string[] };
	questions: { q: string; a: string }[];
};

const goodAnswer = (lift: string) =>
	`It depends on your bodyweight, sex and how long you've trained, so no single number can say. Compare your ${lift} max with your own from a few months ago instead: a steady climb is the sign your training is working.`;

const WARM_UP =
	'Warm up in four or five sets, cutting the reps as the weight climbs: around 50%, 70%, 80% and 90% of the max you expect.';

const REST = 'Rest 3–5 minutes between heavy singles, and stop the day a rep slows to a grind.';

export const LIFTS: Lift[] = [
	{
		slug: 'bench',
		name: 'Bench press',
		short: 'Bench',
		path: `${ONE_REP_MAX_PATH}/bench`,
		title: 'Bench Press 1RM Calculator — Free, kg & lb — eassy',
		description:
			'Estimate your bench press one rep max from any set of 1 to 12 reps, then see your training weights from 50% to 100% of it. Works in kg and lb.',
		claim: ['Your bench max.', 'No spotter needed.'],
		lead: 'Enter one hard set of bench press. Get your estimated one rep max, and the weight for every percentage you train at.',
		preset: { lb: 225, kg: 100 },
		testing: {
			title: 'Testing a true bench max.',
			intro: 'If you do want to max out, set it up so a missed rep costs nothing.',
			steps: [
				'Bench with a spotter, or with the safety arms set just below your chest at the bottom.',
				WARM_UP,
				'Touch your chest on every rep and press without a bounce. A bounced rep reads high.',
				REST
			]
		},
		questions: [
			{ q: 'Is my bench press 1RM good?', a: goodAnswer('bench') },
			{
				q: 'What percentage of my 1RM should I bench for 5×5?',
				a: 'Around 75–80% for most lifters; the table above shows the weight. If the last set is a grind, take off 5% next time.'
			},
			{
				q: 'Do paused reps change the estimate?',
				a: 'A little: paused reps read lower than touch-and-go. Estimate from reps done the way you usually train them, and do them the same way each time.'
			},
			{
				q: 'How often should I re-estimate my bench max?',
				a: 'Every four to six weeks, or at the end of a training block. Use a hard set of 3–5 reps with clean form, not one that broke down.'
			}
		]
	},
	{
		slug: 'squat',
		name: 'Squat',
		short: 'Squat',
		path: `${ONE_REP_MAX_PATH}/squat`,
		title: 'Squat 1RM Calculator — Free, kg & lb — eassy',
		description:
			'Estimate your squat one rep max from any set of 1 to 12 reps, then see your training weights from 50% to 100% of it. Works in kg and lb.',
		claim: ['Your squat max.', 'Without the grind.'],
		lead: 'Enter one hard set of squats. Get your estimated one rep max, and the weight for every percentage you train at.',
		preset: { lb: 315, kg: 140 },
		testing: {
			title: 'Testing a true squat max.',
			intro: 'If you do want to max out, set it up so a missed rep costs nothing.',
			steps: [
				'Squat inside a rack with the safety pins set just below the bottom of your squat.',
				WARM_UP,
				'Hit the same depth on every rep, warm-ups included. A rep that cuts depth isn’t a max.',
				REST
			]
		},
		questions: [
			{ q: 'Is my squat 1RM good?', a: goodAnswer('squat') },
			{
				q: 'Does squat depth change my estimate?',
				a: 'Yes. A half squat moves more weight than a full one, so estimate from sets at the depth you normally train, or the number won’t match your working weights.'
			},
			{
				q: 'High bar or low bar?',
				a: 'Most lifters squat a little more low bar. If you train both, keep a separate estimate for each.'
			},
			{
				q: 'How often should I re-estimate my squat max?',
				a: 'Every four to six weeks, or at the end of a training block. Use a hard set of 3–5 reps at full depth.'
			}
		]
	},
	{
		slug: 'deadlift',
		name: 'Deadlift',
		short: 'Deadlift',
		path: `${ONE_REP_MAX_PATH}/deadlift`,
		title: 'Deadlift 1RM Calculator — Free, kg & lb — eassy',
		description:
			'Estimate your deadlift one rep max from any set of 1 to 12 reps, then see your training weights from 50% to 100% of it. Works in kg and lb.',
		claim: ['Your deadlift max.', 'Without the max-out.'],
		lead: 'Enter one hard set of deadlifts. Get your estimated one rep max, and the weight for every percentage you train at.',
		preset: { lb: 405, kg: 180 },
		testing: {
			title: 'Testing a true deadlift max.',
			intro: 'If you do want to max out, keep every rep one you could repeat.',
			steps: [
				'Pull from the floor with full-size plates, so the bar starts at its standard height.',
				WARM_UP,
				'Reset at the bottom of every rep. Touch-and-go reps bounce off the floor and read high.',
				'End the attempt the moment your back rounds. A max that changes shape isn’t one to train from.'
			]
		},
		questions: [
			{ q: 'Is my deadlift 1RM good?', a: goodAnswer('deadlift') },
			{
				q: 'How many reps should I estimate from?',
				a: 'Three to five. Grip and lower back tire quickly in the deadlift, so a set of 10 usually reads lower than your strength.'
			},
			{
				q: 'Do straps change my max?',
				a: 'They can: straps take grip out of it, so a strapped max often reads higher. Estimate from the sets you’d test with.'
			},
			{
				q: 'Sumo or conventional?',
				a: 'Most lifters are stronger in one than the other. If you train both, keep a separate estimate for each.'
			}
		]
	}
];

export const liftBySlug = (slug: string) => LIFTS.find((l) => l.slug === slug);
