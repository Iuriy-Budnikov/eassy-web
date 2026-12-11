/**
 * The competitors eassy is compared with, by slug, in the order the
 * /compare/ hub lists them. Kept apart from the data so `pages.ts` (read by
 * vite.config.ts) can build every Comparison page's path without loading it.
 * GLOSSARY.md: Comparison page, Alternatives page, Roundup.
 */
export const COMPETITOR_IDS = ['hevy', 'strong', 'fitbod', 'jefit', 'stronglifts', 'alpha-progression'] as const;

export type CompetitorId = (typeof COMPETITOR_IDS)[number];

/**
 * Each competitor's name, as its data file has it, for the links to its pages
 * from every page (the Footer directory, the Section nav) without loading the
 * dataset. The build checks these against the data ($lib/compare).
 */
export const COMPETITOR_NAMES: Record<CompetitorId, string> = {
	hevy: 'Hevy',
	strong: 'Strong',
	fitbod: 'Fitbod',
	jefit: 'Jefit',
	stronglifts: 'StrongLifts',
	'alpha-progression': 'Alpha Progression'
};

/** Those with a Comparison page so far: `/compare/<id>`. */
export const COMPARED: readonly CompetitorId[] = COMPETITOR_IDS;

/**
 * Those with an Alternatives page, `/alternatives/<id>`, and the three other
 * apps each one offers beside eassy, picked for what people leaving that app
 * tend to want: a similar logger, a planner, a cheaper option.
 */
export const ALTERNATIVES: Partial<Record<CompetitorId, readonly CompetitorId[]>> = {
	hevy: ['strong', 'fitbod', 'jefit'],
	strong: ['hevy', 'jefit', 'alpha-progression'],
	fitbod: ['alpha-progression', 'hevy', 'jefit'],
	jefit: ['hevy', 'strong', 'fitbod'],
	stronglifts: ['strong', 'hevy', 'alpha-progression']
};

/** The Roundups, `/best/<id>`. Their contents are in ./roundups.ts. */
export const ROUNDUP_IDS = ['apple-watch-weightlifting-app', 'free-workout-tracker', 'gym-app-iphone'] as const;

export type RoundupId = (typeof ROUNDUP_IDS)[number];
