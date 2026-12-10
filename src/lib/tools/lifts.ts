import type { Preset } from './lift-set.svelte';

export const ONE_REP_MAX_PATH = '/tools/one-rep-max-calculator';

/** The main One rep max calculator's starting set: 225 lb / 100 kg for 5. */
export const MAIN_PRESET: Preset = { lb: 225, kg: 100 };

/**
 * A Lift variant (GLOSSARY.md): the One rep max calculator set up for one
 * lift and written for that lift's own search. Its copy is in the messages
 * under `lifts[slug]`.
 */
export type Lift = {
	slug: 'bench' | 'squat' | 'deadlift';
	/** Its English path; `href` gives the current language's. */
	path: string;
	/** Round "plate" numbers people search for, for 5 reps. */
	preset: Preset;
};

export const LIFTS: Lift[] = [
	{ slug: 'bench', path: `${ONE_REP_MAX_PATH}/bench`, preset: { lb: 225, kg: 100 } },
	{ slug: 'squat', path: `${ONE_REP_MAX_PATH}/squat`, preset: { lb: 315, kg: 140 } },
	{ slug: 'deadlift', path: `${ONE_REP_MAX_PATH}/deadlift`, preset: { lb: 405, kg: 180 } }
];

export const liftBySlug = (slug: string) => LIFTS.find((l) => l.slug === slug);
