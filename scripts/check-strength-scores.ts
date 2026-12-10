/**
 * Checks the Strength score formulas against published values:
 * `node scripts/check-strength-scores.ts`. Exits non-zero on a mismatch.
 *
 * Sources:
 * - Wilks: OpenPowerlifting's coefficient tests (crates/coefficients/src/wilks.rs).
 * - Wilks2: World Powerlifting's Wilks 2020 page (worldpowerlifting.com/wilks-formula):
 *   its coefficient table and its women's record score.
 * - DOTS: OpenPowerlifting meet results (openpowerlifting.org/u/raywilliams, /u/jessicabuettner),
 *   only rows whose bodyweight is printed exactly (it is shown to 0.1 kg, and
 *   82.72 kg printed as 82.7 moves DOTS by 0.06).
 * - IPF GL: OpenPowerlifting's tests (goodlift.rs), from 2019 IPF championship
 *   results, and its GL Points rankings (openpowerlifting.org/rankings/…/by-goodlift).
 */
import { dots, ipfGl, wilks, wilks2 } from '../src/lib/tools/strength-score.ts';

type Case = { name: string; got: number; want: number; places: number };

const cases: Case[] = [
	{ name: 'Wilks M 100 kg / 1000 kg', got: wilks('men', 100, 1000), want: 608.58907, places: 4 },
	{ name: 'Wilks F 60 kg / 500 kg', got: wilks('women', 60, 500), want: 557.4434, places: 3 },
	{ name: 'Wilks M coefficient 100 kg', got: wilks('men', 100, 1), want: 0.6085890719066511, places: 10 },
	{ name: 'Wilks F coefficient 100 kg', got: wilks('women', 100, 1), want: 0.8325833167368228, places: 10 },

	{ name: 'Wilks2 M coefficient 69.45 kg', got: wilks2('men', 69.45, 1), want: 0.8971, places: 4 },
	{ name: 'Wilks2 M coefficient 60 kg', got: wilks2('men', 60, 1), want: 0.9968, places: 4 },
	{ name: 'Wilks2 M coefficient 100 kg', got: wilks2('men', 100, 1), want: 0.7294, places: 4 },
	{ name: 'Wilks2 F coefficient 50 kg', got: wilks2('women', 50, 1), want: 1.5091, places: 4 },
	{ name: 'Wilks2 F coefficient 60 kg', got: wilks2('women', 60, 1), want: 1.319, places: 4 },
	{ name: 'Wilks2 F coefficient 100 kg', got: wilks2('women', 100, 1), want: 1.0525, places: 4 },
	{ name: 'Wilks2 F 71.80 kg / 533 kg', got: wilks2('women', 71.8, 533), want: 633.55, places: 2 },

	{ name: 'DOTS M 200 kg / 1025 kg', got: dots('men', 200, 1025), want: 512.78, places: 2 },
	{ name: 'DOTS M 197.5 kg / 995 kg', got: dots('men', 197.5, 995), want: 499.12, places: 2 },
	{ name: 'DOTS F 83 kg / 577.5 kg', got: dots('women', 83, 577.5), want: 534.44, places: 2 },

	{
		name: 'IPF GL M equipped PL 92.04 kg / 1035 kg (Inzarkin, 2019)',
		got: ipfGl('men', 92.04, 1035, 'equipped', 'powerlifting'),
		want: 112.85,
		places: 2
	},
	{
		name: 'IPF GL F classic bench 70.5 kg / 122.5 kg (Torronen, 2019)',
		got: ipfGl('women', 70.5, 122.5, 'classic', 'bench'),
		want: 96.78,
		places: 2
	},
	{
		name: 'IPF GL M classic PL 87.2 kg / 1013 kg (Haack, 2024)',
		got: ipfGl('men', 87.2, 1013, 'classic', 'powerlifting'),
		want: 136.8,
		places: 2
	},
	{
		name: 'IPF GL M classic PL 125.3 kg / 1225 kg (Engelbrecht, 2026)',
		got: ipfGl('men', 125.3, 1225, 'classic', 'powerlifting'),
		want: 139.77,
		places: 2
	},
	{
		name: 'IPF GL F equipped PL 76 kg / 726 kg (Sitko, 2022)',
		got: ipfGl('women', 76, 726, 'equipped', 'powerlifting'),
		want: 119.12,
		places: 2
	},
	{
		name: 'IPF GL F equipped PL 62.7 kg / 657.5 kg (Garra, 2022)',
		got: ipfGl('women', 62.7, 657.5, 'equipped', 'powerlifting'),
		want: 119.02,
		places: 2
	},
	{
		name: 'IPF GL F classic bench 120.2 kg / 205 kg (Mathis, 2016)',
		got: ipfGl('women', 120.2, 205, 'classic', 'bench'),
		want: 145.5,
		places: 2
	}
];

let failed = 0;
for (const c of cases) {
	const ok = Math.abs(c.got - c.want) <= 0.5 * 10 ** -c.places + 1e-9;
	if (!ok) failed++;
	console.log(`${ok ? 'ok  ' : 'FAIL'} ${c.name}: ${c.got.toFixed(c.places)} (want ${c.want})`);
}
process.exit(failed ? 1 : 0);
