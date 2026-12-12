import { EPLEY, MAX_REPS } from './one-rep-max';
import { MAX_TARGET } from './plates';
import type { Unit } from './units.svelte';

export const RPE_CHART_PATH = '/tools/rpe-chart';

/** The chart's columns: RPE 10 down to 6 in half steps, RIR 0 to 4. */
export const RPE_STEPS = [10, 9.5, 9, 8.5, 8, 7.5, 7, 6.5, 6];

/** The chart's rows: 1 to 12 reps, where the One rep max calculator stops too. */
export const REP_ROWS = Array.from({ length: MAX_REPS }, (_, i) => i + 1);

/** RIR (GLOSSARY.md) is RPE counted the other way. */
export const rirOf = (rpe: number) => 10 - rpe;

/**
 * The %1RM a set of `reps` at `rpe` takes: Epley run on the reps the lifter
 * could have done (reps + RIR), the same maths as the One rep max calculator,
 * so the two Tools never disagree. RTS-style charts read a little higher on
 * the singles row (RPE 9.5 × 1 is 95.2% here, 97.8% there); the page says
 * Epley is roughest there and where reps + RIR pass 12. Chosen over the RTS
 * numbers for that consistency, not because either is exact.
 */
export function percentOf(reps: number, rpe: number): number {
	return 100 / EPLEY.estimate(1, reps + rirOf(rpe));
}

/**
 * A link that opens the RPE chart at a one rep max, from another Tool:
 * `rpeLink(href(RPE_CHART_PATH), 140, 'kg')` → `/tools/rpe-chart#1rm=140&unit=kg`,
 * in the fragment as `plateLink` does; `readRpeLink` still reads `?1rm=`.
 */
export const rpeLink = (path: string, oneRepMax: number, unit: Unit) =>
	`${path}#1rm=${oneRepMax}&unit=${unit}`;

/** The one rep max and unit an `rpeLink` carries, if it carries a usable one. */
export function readRpeLink(search: string): { oneRepMax: number; unit: Unit } | null {
	const params = new URLSearchParams(search);
	const unit = params.get('unit');
	const oneRepMax = Number(params.get('1rm'));
	if ((unit !== 'kg' && unit !== 'lb') || !(oneRepMax > 0) || oneRepMax > MAX_TARGET[unit])
		return null;
	return { oneRepMax, unit };
}
