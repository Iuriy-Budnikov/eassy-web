import { browser } from '$app/environment';
import { num } from '$lib/i18n';

export type Unit = 'kg' | 'lb';

const STORAGE_KEY = 'eassy_weight_unit';

/**
 * The weight unit the Tools use. Prerendered HTML says lb, the US being the
 * biggest market; in the browser a stored choice wins, then the locale: lb
 * for en-US, kg for everyone else.
 */
export const units = $state<{ unit: Unit }>({ unit: 'lb' });

export function loadUnit(): void {
	if (!browser) return;
	let stored: string | null = null;
	try {
		stored = localStorage.getItem(STORAGE_KEY);
	} catch {
		// Private modes can throw; fall through to the locale.
	}
	if (stored === 'kg' || stored === 'lb') {
		units.unit = stored;
		return;
	}
	units.unit = navigator.language === 'en-US' ? 'lb' : 'kg';
}

export function setUnit(unit: Unit): void {
	units.unit = unit;
	try {
		localStorage.setItem(STORAGE_KEY, unit);
	} catch {
		// Non-fatal: the choice lasts for this page only.
	}
}

export const LB_PER_KG = 2.20462;

/** The smallest jump a lifter can load on a barbell: a pair of plates. */
export const PLATE_STEP: Record<Unit, number> = { lb: 5, kg: 2.5 };

/** Rounded to what a lifter would read: whole lb, half kg. */
export function roundWeight(value: number, unit: Unit): number {
	const step = unit === 'kg' ? 0.5 : 1;
	return Math.round(value / step) * step;
}

/** Rounded to what a lifter can load on a barbell: 5 lb, 2.5 kg. */
export function roundToPlates(value: number, unit: Unit): number {
	const step = PLATE_STEP[unit];
	return Math.round(value / step) * step;
}

export function formatWeight(value: number | null, unit: Unit): string {
	return value === null ? '—' : num(roundWeight(value, unit), 1);
}

export function convertWeight(value: number, from: Unit, to: Unit): number {
	if (from === to) return value;
	return roundWeight(to === 'kg' ? value / LB_PER_KG : value * LB_PER_KG, to);
}
