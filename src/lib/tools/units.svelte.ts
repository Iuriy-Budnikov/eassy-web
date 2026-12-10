import { browser } from '$app/environment';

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
