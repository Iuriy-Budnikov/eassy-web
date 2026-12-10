import { LIFTS, ONE_REP_MAX_PATH } from './lifts';
import { PLATE_CALCULATOR_PATH } from './plates';

/** A Tool (GLOSSARY.md) as the /tools hub lists it. */
export type ToolEntry = {
	path: string;
	name: string;
	summary: string;
	/** Its Lift variants, linked under the Tool rather than listed as Tools. */
	variants?: { path: string; name: string }[];
};

/** The Tools that exist, in the order the hub shows them. */
export const TOOLS: ToolEntry[] = [
	{
		path: ONE_REP_MAX_PATH,
		name: 'One rep max calculator',
		summary: 'Estimate your 1RM from any set of 1 to 12 reps.',
		variants: LIFTS.map((l) => ({ path: l.path, name: l.short }))
	},
	{
		path: PLATE_CALCULATOR_PATH,
		name: 'Plate calculator',
		summary: 'See which plates to load on each side of the bar, in kg or lb.'
	}
];
