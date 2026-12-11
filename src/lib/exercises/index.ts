import COMBOS from './data/combos.json';
import SLUGS from './data/slugs.json';

/**
 * The Exercise library (docs/seo-sitemap.md, Phase 2): what pages and
 * components share. The data itself is read on the server only, in
 * $lib/server/exercises.ts.
 */

/** The muscles with a Muscle hub, by the app's name, in anatomical order. */
export const MUSCLES = [
	'Chest',
	'Shoulders',
	'Biceps',
	'Triceps',
	'Forearms',
	'Lats',
	'Traps',
	'Lower Back',
	'Abs',
	'Obliques',
	'Glutes',
	'Quads',
	'Hamstrings',
	'Adductors',
	'Abductors',
	'Hip Flexors',
	'Calves',
	'Tibialis Anterior'
].filter((m) => m in SLUGS.muscles) as Muscle[];

export type Muscle = keyof typeof SLUGS.muscles;

/** A Muscle hub's English path: `musclePath('Lower Back')` → `/exercises/muscle/lower-back`. */
export const musclePath = (m: Muscle) => `/exercises/muscle/${SLUGS.muscles[m][0]}`;

/** The muscle a Muscle hub's English slug names. */
export const muscleBySlug = (slug: string): Muscle | undefined =>
	(Object.keys(SLUGS.muscles) as Muscle[]).find((m) => SLUGS.muscles[m][0] === slug);

/** One exercise as a page shows it, in one language. */
export interface Exercise {
	/** The English slug: the page's key in src/lib/i18n/pages.ts. */
	slug: string;
	name: string;
	/** The English name, for the image's file and alt text fallback. */
	english: string;
	aliases: string[];
	/** Outside English, the short name people search for, where it isn't already in `name`. */
	search?: string;
	description: string;
	difficulty: string | null;
	equipment: string[];
	/** The Equipment hubs it's listed on ($lib/exercises/equipment.ts). */
	groups: string[];
	muscles: { name: string; activation: number }[];
	/** The app's name for the main muscle, which has a Muscle hub when indexed. */
	main: string | null;
	reps: { min: number; max: number } | null;
	rest: { min: number; max: number } | null;
	steps: string[];
	cues: string[];
	mistakes: string[];
	breathing: string;
	safety: string[];
	popularity: number;
	/** Translated into every language (docs/seo-sitemap.md); else English only. */
	indexed: boolean;
}

/** The app's difficulty levels, in its order. */
export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced', 'Expert'] as const;

/** An exercise image's path at a width: the app's image, re-encoded. */
export const image = (slug: string, width: 480 | 960) => `/media/exercises/${slug}-${width}.webp`;

/** The Exercise page of each 1RM Lift variant's lift, and back. */
export const LIFT_EXERCISES = {
	bench: 'barbell-bench-press',
	squat: 'barbell-back-squat',
	deadlift: 'barbell-deadlift'
} as const;

/** The muscle × equipment hubs, as "Muscle/group". */
export const COMBO_KEYS = COMBOS as string[];

/** A muscle × equipment hub's English path. */
export const comboPath = (muscle: Muscle, group: string) => `${musclePath(muscle)}/${group}`;

/** Exercises on each page of the Exercise library; the rest load on scroll. */
export const LIBRARY_PAGE = 48;

/** The Exercise library's pages: one per LIBRARY_PAGE indexed exercises, the same in every language. */
export const LIBRARY_PAGES = Math.ceil(Object.keys(SLUGS.indexed).length / LIBRARY_PAGE);

/** A page of the Exercise library's English path: the first is the library itself. */
export const libraryPath = (n: number) => (n > 1 ? `/exercises/page/${n}` : '/exercises');
