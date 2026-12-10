/** A Tool (GLOSSARY.md) as the /tools hub lists it. */
export type ToolEntry = {
	path: string;
	name: string;
	summary: string;
};

/** The Tools that exist, in the order the hub shows them. */
export const TOOLS: ToolEntry[] = [
	{
		path: '/tools/one-rep-max-calculator',
		name: 'One rep max calculator',
		summary: 'Estimate your 1RM from any set of 1 to 12 reps.'
	}
];
