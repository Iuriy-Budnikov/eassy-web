/**
 * One filter at the head of the Exercise library and its hubs (muscle or
 * equipment), built on the server by $lib/server/exercise-filter.ts. Every
 * option is a link to a hub, localised already.
 */
export interface ExerciseFilter {
	id: 'muscle' | 'equipment';
	label: string;
	/** "All": the hub one level up, or the Exercise library. */
	any: { name: string; path: string };
	options: { name: string; path: string; current: boolean }[];
}
