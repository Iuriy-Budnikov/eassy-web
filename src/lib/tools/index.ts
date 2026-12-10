import { LIFTS, ONE_REP_MAX_PATH } from './lifts';
import { PLATE_CALCULATOR_PATH } from './plates';
import { RPE_CHART_PATH } from './rpe';
import { DOTS_PATH, IPF_GL_PATH, WILKS_PATH } from './strength-score';
import { WARM_UP_PATH } from './warm-up';

/** A Tool (GLOSSARY.md) as the /tools hub lists it. */
export type ToolEntry = {
	/** Its English path; `href` gives the current language's. */
	path: string;
	/** Its name and summary in `m().tools`. */
	id: 'oneRepMax' | 'plates' | 'warmUp' | 'rpe' | 'wilks' | 'dots' | 'ipfGl';
	/** Its Lift variants, linked under the Tool rather than listed as Tools. */
	variants?: { path: string; slug: string }[];
};

/** The Tools that exist, in the order the hub shows them. */
export const TOOLS: ToolEntry[] = [
	{
		path: ONE_REP_MAX_PATH,
		id: 'oneRepMax',
		variants: LIFTS.map((l) => ({ path: l.path, slug: l.slug }))
	},
	{
		path: PLATE_CALCULATOR_PATH,
		id: 'plates'
	},
	{
		path: WARM_UP_PATH,
		id: 'warmUp'
	},
	{
		path: RPE_CHART_PATH,
		id: 'rpe'
	},
	{
		path: DOTS_PATH,
		id: 'dots'
	},
	{
		path: WILKS_PATH,
		id: 'wilks'
	},
	{
		path: IPF_GL_PATH,
		id: 'ipfGl'
	}
];
