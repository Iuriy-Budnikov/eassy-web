import { EPLEY, isValidSet } from './one-rep-max';
import type { Unit } from './units.svelte';

/** The set a One rep max calculator starts from, in each unit. */
export type Preset = Record<Unit, number>;

/**
 * The set a reader enters in a One rep max calculator, shared by the
 * calculator tile and the %1RM table under it. It starts from the page's
 * preset in the given unit.
 */
export class LiftSet {
	readonly preset: Preset;
	weight = $state(0);
	reps = $state(5);

	readonly valid = $derived(isValidSet(this.weight, this.reps));
	/** The Epley estimate, the page's headline number; null until the set is valid. */
	readonly oneRepMax = $derived(this.valid ? EPLEY.estimate(this.weight, this.reps) : null);

	constructor(preset: Preset, unit: Unit) {
		this.preset = preset;
		this.weight = preset[unit];
	}
}
