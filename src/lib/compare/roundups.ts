import type { CompetitorId, RoundupId } from './ids';
import type { FactKey } from './types';

/**
 * The Roundups (GLOSSARY.md): for each need, the apps in the order we rank
 * them, the facts each card shows, and the Feature landing it links to.
 *
 * eassy is ours and goes first; the page says so. The others are ordered by
 * the page's criteria, read from their facts in the competitor dataset
 * (checked 2026-12-11):
 *
 * - Apple Watch: logging on the watch without the iPhone first (Hevy and
 *   Strong say yes, StrongLifts once the next workout has synced, Jefit's FAQ
 *   needs the phone nearby, Fitbod's watch app is a companion), then price.
 *   Alpha Progression has no watch app and is left out.
 * - Free: what the free version keeps without paying (Alpha Progression's
 *   own plans and unlimited logging, then Hevy's 4 routines and 3 months of
 *   stats, Strong's 3 routines, then Jefit, whose privacy policy says it
 *   may show ads). Fitbod and StrongLifts have no free
 *   version and are left out.
 * - Gym app for iPhone: logging, planning and progression on iPhone, then
 *   Apple Watch, then price.
 */
export const ROUNDUPS: Record<
	RoundupId,
	{ apps: readonly ('eassy' | CompetitorId)[]; facts: readonly FactKey[]; landing: string }
> = {
	'apple-watch-weightlifting-app': {
		apps: ['eassy', 'hevy', 'strong', 'stronglifts', 'jefit', 'fitbod'],
		facts: ['appleWatch', 'watchStandalone', 'price'],
		landing: '/apple-watch'
	},
	'free-workout-tracker': {
		apps: ['eassy', 'alpha-progression', 'hevy', 'strong', 'jefit'],
		facts: ['freePlan', 'ads', 'account'],
		landing: '/free-workout-tracker'
	},
	'gym-app-iphone': {
		apps: ['eassy', 'hevy', 'strong', 'fitbod', 'alpha-progression', 'jefit', 'stronglifts'],
		facts: ['price', 'freePlan', 'appleWatch'],
		landing: '/'
	}
};
