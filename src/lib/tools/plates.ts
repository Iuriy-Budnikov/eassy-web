import type { Unit } from './units.svelte';

export const PLATE_CALCULATOR_PATH = '/tools/plate-calculator';

/**
 * A link that opens the Plate calculator at a weight, from another Tool:
 * `plateLink(href(PLATE_CALCULATOR_PATH), 135, 'lb')` →
 * `/tools/plate-calculator#weight=135&unit=lb`. The values ride in the fragment, so
 * search engines don't take each preset for a page of its own; `readPlateLink`
 * still reads the old `?weight=` form.
 */
export const plateLink = (path: string, weight: number, unit: Unit) =>
	`${path}#weight=${weight}&unit=${unit}`;

/** The weight and unit a `plateLink` carries, if it carries a usable one. */
export function readPlateLink(search: string): { weight: number; unit: Unit } | null {
	const params = new URLSearchParams(search);
	const unit = params.get('unit');
	const weight = Number(params.get('weight'));
	if ((unit !== 'kg' && unit !== 'lb') || !(weight > 0) || weight > MAX_TARGET[unit]) return null;
	return { weight, unit };
}

/** The Plate calculator's starting target: 225 lb / 100 kg. */
export const PLATE_PRESET: Record<Unit, number> = { lb: 225, kg: 100 };

export type BarId = 'barbell' | 'womens' | 'ez' | 'custom';

export type Bar = {
	id: BarId;
	/** The bar's weight in each unit; a custom bar's is typed instead. */
	weight: Record<Unit, number>;
};

/**
 * The bars the picker offers. Each has a twin in the other unit (45 lb ↔
 * 20 kg), so switching units swaps the bar rather than converting it. EZ bars
 * vary by make; the copy says to check yours.
 */
export const BARS: Bar[] = [
	{ id: 'barbell', weight: { lb: 45, kg: 20 } },
	{ id: 'womens', weight: { lb: 35, kg: 15 } },
	{ id: 'ez', weight: { lb: 25, kg: 10 } }
];

export type PlateSize = {
	weight: number;
	/** Diameter and thickness in mm, for the picture. Typical, not exact. */
	diameter: number;
	thickness: number;
	/** Switched on until the reader says otherwise. */
	on: boolean;
};

/** Every plate size the calculator knows, heaviest first. */
export const PLATE_SIZES: Record<Unit, PlateSize[]> = {
	lb: [
		{ weight: 45, diameter: 450, thickness: 38, on: true },
		{ weight: 35, diameter: 356, thickness: 33, on: true },
		{ weight: 25, diameter: 280, thickness: 28, on: true },
		{ weight: 10, diameter: 229, thickness: 22, on: true },
		{ weight: 5, diameter: 203, thickness: 18, on: true },
		{ weight: 2.5, diameter: 165, thickness: 15, on: true },
		{ weight: 1.25, diameter: 140, thickness: 11, on: false }
	],
	kg: [
		{ weight: 25, diameter: 450, thickness: 27, on: true },
		{ weight: 20, diameter: 450, thickness: 22, on: true },
		{ weight: 15, diameter: 400, thickness: 21, on: true },
		{ weight: 10, diameter: 325, thickness: 19, on: true },
		{ weight: 5, diameter: 228, thickness: 16, on: true },
		{ weight: 2.5, diameter: 190, thickness: 15, on: true },
		{ weight: 1.25, diameter: 160, thickness: 12, on: true },
		{ weight: 0.5, diameter: 134, thickness: 9, on: false }
	]
};

export const plateSize = (unit: Unit, weight: number) =>
	PLATE_SIZES[unit].find((p) => p.weight === weight);

/** The heaviest target the calculator will work out, in each unit. */
export const MAX_TARGET: Record<Unit, number> = { lb: 2000, kg: 900 };

export type Load =
	| { kind: 'none' }
	/** The target is no more than the bar itself. */
	| { kind: 'bar-only'; bar: number; target: number }
	| {
			kind: 'plates';
			/** The plates on one side, heaviest first (the order they go on). */
			perSide: number[];
			/** What the loaded bar weighs. */
			total: number;
			/** How far under the target that is; 0 when exact. */
			short: number;
			/** The next weight up that the plates can make, if any. */
			next: number | null;
	  };

// Plates and bars can have fractions (1.25, 0.5, a custom 18.6); working in
// hundredths keeps the sums exact.
const SCALE = 100;
const toInt = (n: number) => Math.round(n * SCALE);
const fromInt = (n: number) => n / SCALE;

/**
 * The plates to put on each side of the bar for a target total.
 *
 * Every plate size that is on can be used any number of times. When the
 * target can't be made exactly, this loads the heaviest weight under it
 * (never over) and says how far short that is and what the next weight up
 * would be. Among loads of the same weight it picks the fewest plates, and
 * among those the heaviest ones, as a lifter would.
 */
export function loadBar(target: number, bar: number, plates: number[]): Load {
	if (!Number.isFinite(target) || !Number.isFinite(bar) || target <= 0 || bar < 0) {
		return { kind: 'none' };
	}
	if (target <= bar) return { kind: 'bar-only', bar, target };

	const sizes = [...new Set(plates.map(toInt))].filter((p) => p > 0).sort((a, b) => b - a);
	const side = Math.floor((toInt(target) - toInt(bar)) / 2);
	if (sizes.length === 0) {
		return { kind: 'plates', perSide: [], total: bar, short: target - bar, next: null };
	}

	// Unbounded coin change up to one plate past the target, so the next
	// weight up is found too: fewest[s] is the fewest plates that make s.
	const limit = side + sizes[0];
	const fewest = new Int32Array(limit + 1).fill(-1);
	fewest[0] = 0;
	for (let s = 1; s <= limit; s++) {
		let best = -1;
		for (const p of sizes) {
			if (p > s) continue;
			const prev = fewest[s - p];
			if (prev >= 0 && (best < 0 || prev + 1 < best)) best = prev + 1;
		}
		fewest[s] = best;
	}

	let made = side;
	while (made > 0 && fewest[made] < 0) made--;
	let above = side + 1;
	while (above <= limit && fewest[above] < 0) above++;

	const perSide: number[] = [];
	for (let s = made; s > 0; ) {
		// Heaviest plate that keeps the count minimal.
		const p = sizes.find((p) => p <= s && fewest[s - p] === fewest[s] - 1)!;
		perSide.push(fromInt(p));
		s -= p;
	}

	const barInt = toInt(bar);
	const total = fromInt(barInt + 2 * made);
	return {
		kind: 'plates',
		perSide,
		total,
		short: fromInt(toInt(target) - (barInt + 2 * made)),
		next: above <= limit ? fromInt(barInt + 2 * above) : null
	};
}

/** Plates as a lifter reads them: "45 × 2, 25". */
export function groupPlates(perSide: number[]): { weight: number; count: number }[] {
	const groups: { weight: number; count: number }[] = [];
	for (const w of perSide) {
		const last = groups[groups.length - 1];
		if (last && last.weight === w) last.count++;
		else groups.push({ weight: w, count: 1 });
	}
	return groups;
}
