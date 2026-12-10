import { BARS, PLATE_SIZES, type BarId } from './plates';
import { convertWeight, type Unit } from './units.svelte';

/**
 * The reader's bar and the plates their gym has, shared by every Tool that
 * loads a bar (the Plate and Warm-up calculators) and remembered between
 * visits next to the unit, so a returning lifter sees their own gym.
 *
 * Prerendered HTML uses the defaults; `restoreSetup` reads the saved setup
 * in the browser.
 */

const SETUP_KEY = 'eassy_plate_setup';

type Saved = {
	bar: BarId;
	custom: { unit: Unit; weight: number };
	off: Record<Unit, number[]>;
};

const defaultOff = (unit: Unit) => PLATE_SIZES[unit].filter((p) => !p.on).map((p) => p.weight);

export const setup = $state<{ bar: BarId; custom: number; off: Record<Unit, number[]> }>({
	bar: 'barbell',
	// A custom bar's weight, in the current unit.
	custom: BARS[0].weight.lb,
	off: { lb: defaultOff('lb'), kg: defaultOff('kg') }
});

let restored = false;

/** Reads the saved setup, in the given unit. Call once the unit is known. */
export function restoreSetup(unit: Unit): void {
	setup.custom = BARS[0].weight[unit];
	try {
		const saved = JSON.parse(localStorage.getItem(SETUP_KEY) ?? 'null') as Saved | null;
		if (saved) {
			if (saved.bar === 'custom' || BARS.some((b) => b.id === saved.bar)) setup.bar = saved.bar;
			if (saved.bar === 'custom' && Number.isFinite(saved.custom?.weight)) {
				setup.custom = convertWeight(saved.custom.weight, saved.custom.unit, unit);
			}
			for (const u of ['lb', 'kg'] as const) {
				if (Array.isArray(saved.off?.[u])) setup.off[u] = saved.off[u].filter(Number.isFinite);
			}
		}
	} catch {
		// Private modes and stale data: start from the defaults.
	}
	restored = true;
}

/**
 * Saves the setup. Call it from an `$effect`: it reads the whole setup, so
 * the effect runs again on any change. Nothing is saved before
 * `restoreSetup`, so the defaults never overwrite a saved setup.
 */
export function saveSetup(unit: Unit): void {
	const saved: Saved = {
		bar: setup.bar,
		custom: { unit, weight: setup.custom },
		off: $state.snapshot(setup.off)
	};
	if (!restored) return;
	try {
		localStorage.setItem(SETUP_KEY, JSON.stringify(saved));
	} catch {
		// Non-fatal: the setup lasts for this page only.
	}
}

/** Before the unit switches: a custom bar in use converts; one never picked keeps a round default. */
export function switchSetupUnit(from: Unit, to: Unit): void {
	setup.custom =
		setup.bar === 'custom' ? convertWeight(setup.custom, from, to) : BARS[0].weight[to];
}

/** What the chosen bar weighs. */
export const barWeight = (unit: Unit): number =>
	setup.bar === 'custom' ? setup.custom : BARS.find((b) => b.id === setup.bar)!.weight[unit];

/** The plate sizes the reader has, heaviest first. */
export const platesOn = (unit: Unit): number[] =>
	PLATE_SIZES[unit].filter((p) => !setup.off[unit].includes(p.weight)).map((p) => p.weight);
