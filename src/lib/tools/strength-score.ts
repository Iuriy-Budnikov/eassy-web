/**
 * The Strength score formulas (GLOSSARY.md): Wilks (with Wilks2 beside it),
 * DOTS and IPF GL. Each takes sex, bodyweight and total in kg and gives
 * points. Coefficients are the published ones, copied verbatim; the pages
 * print them from here, so the table and the maths can't drift apart.
 *
 * Checked against published values by `node scripts/check-strength-scores.ts`.
 */

export const WILKS_PATH = '/tools/wilks-calculator';
export const DOTS_PATH = '/tools/dots-calculator';
export const IPF_GL_PATH = '/tools/ipf-gl-calculator';

export type Sex = 'men' | 'women';
export type Formula = 'wilks' | 'dots' | 'ipfGl';
export type Equipment = 'classic' | 'equipped';
export type Event = 'powerlifting' | 'bench';

export const FORMULAS: { id: Formula; path: string }[] = [
	{ id: 'wilks', path: WILKS_PATH },
	{ id: 'dots', path: DOTS_PATH },
	{ id: 'ipfGl', path: IPF_GL_PATH }
];

/** A polynomial's coefficients from the constant term up, as published. */
type Poly = { coefficients: string[]; min: number; max: number };

/** a + bx + cx² + … at `x`. */
const poly = (coefficients: string[], x: number) =>
	coefficients.reduce((sum, c, i) => sum + Number(c) * x ** i, 0);

/** Points from a polynomial formula: total × numerator ÷ poly(bodyweight). */
const polyScore = (numerator: number, p: Poly, bodyweight: number, total: number) =>
	(total * numerator) / poly(p.coefficients, Math.min(p.max, Math.max(p.min, bodyweight)));

/**
 * Original Wilks, used by the IPF until the end of 2018: 500 ÷ (a + bx + … + fx⁵).
 * Bodyweight is held to the range OpenPowerlifting uses, past which the
 * polynomial runs away.
 */
export const WILKS: Record<Sex, Poly> = {
	men: {
		coefficients: [
			'-216.0475144',
			'16.2606339',
			'-0.002388645',
			'-0.00113732',
			'7.01863E-06',
			'-1.291E-08'
		],
		min: 40,
		max: 201.9
	},
	women: {
		coefficients: [
			'594.31747775582',
			'-27.23842536447',
			'0.82112226871',
			'-0.00930733913',
			'4.731582E-05',
			'-9.054E-08'
		],
		min: 26.51,
		max: 154.53
	}
};

/**
 * Wilks2 (Robert Wilks, Powerlifting Australia, 2020): 600 ÷ (a + bx + … + fx⁵).
 * Its published lookup tables start at 40 kg, so lighter lifters are held
 * there; past 200.95 kg (men) and 150.95 kg (women) the coefficient is held
 * flat too.
 */
export const WILKS2: Record<Sex, Poly> = {
	men: {
		coefficients: [
			'47.4617885411949',
			'8.47206137941125',
			'0.073694103462609',
			'-0.00139583381094385',
			'7.07665973070743E-06',
			'-1.20804336482315E-08'
		],
		min: 40,
		max: 200.95
	},
	women: {
		coefficients: [
			'-125.425539779509',
			'13.7121941940668',
			'-0.0330725063103405',
			'-0.0010504000506583',
			'9.38773881462799E-06',
			'-2.3334613884954E-08'
		],
		min: 40,
		max: 150.95
	}
};

/** DOTS (BVDK, Tim Konertz, 2019): 500 ÷ (a + bx + … + ex⁴), bodyweight held in range. */
export const DOTS: Record<Sex, Poly> = {
	men: {
		coefficients: ['-307.75076', '24.0900756', '-0.1918759221', '0.0007391293', '-0.000001093'],
		min: 40,
		max: 210
	},
	women: {
		coefficients: ['-57.96288', '13.6175032', '-0.1126655495', '0.0005158568', '-0.0000010706'],
		min: 40,
		max: 150
	}
};

/** IPF GL (IPF, 2020): total × 100 ÷ (A − B·e^(−C·bodyweight)). */
export const IPF_GL: Record<Event, Record<Equipment, Record<Sex, [string, string, string]>>> = {
	powerlifting: {
		classic: {
			men: ['1199.72839', '1025.18162', '0.00921'],
			women: ['610.32796', '1045.59282', '0.03048']
		},
		equipped: {
			men: ['1236.25115', '1449.21864', '0.01644'],
			women: ['758.63878', '949.31382', '0.02435']
		}
	},
	bench: {
		classic: {
			men: ['320.98041', '281.40258', '0.01008'],
			women: ['142.40398', '442.52671', '0.04724']
		},
		equipped: {
			men: ['381.22073', '733.79378', '0.02398'],
			women: ['221.82209', '357.00377', '0.02937']
		}
	}
};

/** The IPF doesn't score lifters under 35 kg; IPF GL gives 0 there, as OpenPowerlifting does. */
export const IPF_GL_MIN_BODYWEIGHT = 35;

export const wilks = (sex: Sex, bodyweight: number, total: number) =>
	polyScore(500, WILKS[sex], bodyweight, total);

export const wilks2 = (sex: Sex, bodyweight: number, total: number) =>
	polyScore(600, WILKS2[sex], bodyweight, total);

export const dots = (sex: Sex, bodyweight: number, total: number) =>
	polyScore(500, DOTS[sex], bodyweight, total);

export function ipfGl(
	sex: Sex,
	bodyweight: number,
	total: number,
	equipment: Equipment = 'classic',
	event: Event = 'powerlifting'
): number {
	if (bodyweight < IPF_GL_MIN_BODYWEIGHT) return 0;
	const [a, b, c] = IPF_GL[event][equipment][sex].map(Number);
	return Math.max(0, (total * 100) / (a - b * Math.exp(-c * bodyweight)));
}

/** A Strength score with IPF GL at its defaults (Classic Powerlifting) unless set. */
export function score(
	formula: Formula,
	sex: Sex,
	bodyweight: number,
	total: number,
	equipment?: Equipment,
	event?: Event
): number {
	if (formula === 'wilks') return wilks(sex, bodyweight, total);
	if (formula === 'dots') return dots(sex, bodyweight, total);
	return ipfGl(sex, bodyweight, total, equipment, event);
}
