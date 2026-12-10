/**
 * One rep max estimates from a submaximal set.
 *
 * Every formula gives the weight itself for a single, and all of them drift
 * apart as reps rise, which is why the calculator stops at 12.
 */

export const MAX_REPS = 12;

export type Formula = {
	id: 'epley' | 'brzycki' | 'lombardi';
	/** A surname, the same in every language; the expression and note are in the messages. */
	name: string;
	estimate: (weight: number, reps: number) => number;
};

export const EPLEY: Formula = {
	id: 'epley',
	name: 'Epley',
	estimate: (w, r) => (r === 1 ? w : w * (1 + r / 30))
};

export const BRZYCKI: Formula = {
	id: 'brzycki',
	name: 'Brzycki',
	estimate: (w, r) => (w * 36) / (37 - r)
};

export const LOMBARDI: Formula = {
	id: 'lombardi',
	name: 'Lombardi',
	estimate: (w, r) => w * r ** 0.1
};

/** Epley first: it is the headline number. */
export const FORMULAS: Formula[] = [EPLEY, BRZYCKI, LOMBARDI];

/** Whether a set can be estimated from: positive weight, whole reps 1–12. */
export function isValidSet(weight: number, reps: number): boolean {
	return (
		Number.isFinite(weight) && weight > 0 && Number.isInteger(reps) && reps >= 1 && reps <= MAX_REPS
	);
}
