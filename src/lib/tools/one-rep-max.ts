/**
 * One rep max estimates from a submaximal set.
 *
 * Every formula gives the weight itself for a single, and all of them drift
 * apart as reps rise, which is why the calculator stops at 12.
 */

export const MAX_REPS = 12;

export type Formula = {
	id: 'epley' | 'brzycki' | 'lombardi';
	name: string;
	/** The formula as printed on the page. */
	expression: string;
	/** One line on how it behaves, for the page. */
	note: string;
	estimate: (weight: number, reps: number) => number;
};

export const EPLEY: Formula = {
	id: 'epley',
	name: 'Epley',
	expression: 'weight × (1 + reps ÷ 30)',
	note: 'The most widely used, and the one eassy uses in the app.',
	estimate: (w, r) => (r === 1 ? w : w * (1 + r / 30))
};

export const BRZYCKI: Formula = {
	id: 'brzycki',
	name: 'Brzycki',
	expression: 'weight × 36 ÷ (37 − reps)',
	note: 'Reads lower than Epley below 10 reps and meets it at 10.',
	estimate: (w, r) => (w * 36) / (37 - r)
};

export const LOMBARDI: Formula = {
	id: 'lombardi',
	name: 'Lombardi',
	expression: 'weight × reps^0.10',
	note: 'A power curve that rises fast over the first few reps, then flattens.',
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
