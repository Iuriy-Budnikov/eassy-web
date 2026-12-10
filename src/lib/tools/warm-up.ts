import { MAX_TARGET, loadBar } from './plates';
import type { Unit } from './units.svelte';

export const WARM_UP_PATH = '/tools/warm-up-calculator';

/** The Warm-up calculator's starting working weight: 225 lb / 100 kg. */
export const WARM_UP_PRESET: Record<Unit, number> = { lb: 225, kg: 100 };

/**
 * The Warm-up ramp (GLOSSARY.md): the empty bar twice, then 40, 60 and 80%
 * of the working weight with fewer reps each time.
 */
export const RAMP: { percent: number | 'bar'; reps: number }[] = [
	{ percent: 'bar', reps: 10 },
	{ percent: 'bar', reps: 5 },
	{ percent: 40, reps: 5 },
	{ percent: 60, reps: 3 },
	{ percent: 80, reps: 2 }
];

export type RampSet = {
	/** The empty bar, a warm-up at a percentage of the working weight, or the work sets. */
	kind: 'bar' | 'warm-up' | 'work';
	/** For a warm-up, the percentage it is aimed at. */
	percent?: number;
	weight: number;
	/** Null for the work sets: their reps are the lifter's own. */
	reps: number | null;
	/** The plates on one side, heaviest first. */
	perSide: number[];
};

export type Ramp =
	| { kind: 'none'; tooHeavy: boolean }
	| {
			kind: 'ramp';
			sets: RampSet[];
			/** How far under the working weight the plates can load; 0 when exact. */
			short: number;
	  };

/** The loadable weight closest to `target`, the lighter one on a tie. */
function nearest(target: number, bar: number, plates: number[]): number {
	const load = loadBar(target, bar, plates);
	if (load.kind === 'none') return target;
	if (load.kind === 'bar-only') return bar;
	if (load.next !== null && load.next - target < target - load.total) return load.next;
	return load.total;
}

const perSide = (weight: number, bar: number, plates: number[]) => {
	const load = loadBar(weight, bar, plates);
	return load.kind === 'plates' ? load.perSide : [];
};

/**
 * The Warm-up ramp for a working weight, on the reader's bar and plates.
 *
 * Every warm-up is the loadable weight nearest its percentage. A warm-up
 * that lands on the bar, repeats the one before it or reaches the work sets
 * is dropped, so a light working weight gets a shorter ramp. The work sets
 * are the heaviest weight the plates can load without going over, as the
 * Plate calculator loads them; at or under the bar, there are no warm-ups.
 */
export function warmUpRamp(working: number, bar: number, plates: number[], unit: Unit): Ramp {
	if (!Number.isFinite(working) || working <= 0 || !Number.isFinite(bar) || bar < 0) {
		return { kind: 'none', tooHeavy: false };
	}
	if (working > MAX_TARGET[unit]) return { kind: 'none', tooHeavy: true };

	const work = loadBar(working, bar, plates);
	const top = work.kind === 'plates' ? work.total : bar;
	const short = work.kind === 'plates' ? work.short : 0;
	const workSet: RampSet = { kind: 'work', weight: top, reps: null, perSide: perSide(top, bar, plates) };

	if (top <= bar) return { kind: 'ramp', sets: [workSet], short };

	const sets: RampSet[] = [];
	let last = bar;
	for (const step of RAMP) {
		if (step.percent === 'bar') {
			sets.push({ kind: 'bar', weight: bar, reps: step.reps, perSide: [] });
			continue;
		}
		const weight = nearest((working * step.percent) / 100, bar, plates);
		if (weight <= last || weight >= top) continue;
		sets.push({
			kind: 'warm-up',
			percent: step.percent,
			weight,
			reps: step.reps,
			perSide: perSide(weight, bar, plates)
		});
		last = weight;
	}
	sets.push(workSet);
	return { kind: 'ramp', sets, short };
}
