import { COMBO_KEYS, MUSCLES, comboPath, musclePath, type Muscle } from '$lib/exercises';
import TERMS from '$lib/exercises/data/terms.json';
import { GROUPS, groupPath, type Group } from '$lib/exercises/equipment';
import type { ExerciseFilter } from '$lib/exercises/filter';
import type { Lang } from '$lib/i18n/languages';
import { loadMessages } from '$lib/i18n/messages';
import { localise } from '$lib/i18n/pages';

/**
 * The muscle and equipment filters at the head of the Exercise library and
 * its hubs, for their server loads to return as `filters`. Each option is a
 * link to a hub, and the two compose: on a Muscle hub the equipment filter
 * leads to its Combination hubs, and "All" leads back up a level.
 */
export async function exerciseFilters(
	lang: Lang,
	at: { muscle?: Muscle; group?: Group } = {}
): Promise<ExerciseFilter[]> {
	const t = (await loadMessages(lang)).exercises;
	const { muscle, group } = at;
	const combo = (m: Muscle, g: Group) => COMBO_KEYS.includes(`${m}/${g}`);
	const muscleName = (m: Muscle) => (TERMS.muscles as Record<string, Record<Lang, string>>)[m]?.[lang] ?? m;

	return [
		{
			id: 'muscle',
			label: t.filter.muscle,
			any: { name: t.filter.anyMuscle, path: localise(group ? groupPath(group) : '/exercises', lang) },
			options: (group ? MUSCLES.filter((m) => combo(m, group)) : MUSCLES).map((m) => ({
				name: muscleName(m),
				path: localise(group ? comboPath(m, group) : musclePath(m), lang),
				current: m === muscle
			}))
		},
		{
			id: 'equipment',
			label: t.filter.equipment,
			any: { name: t.filter.anyEquipment, path: localise(muscle ? musclePath(muscle) : '/exercises', lang) },
			options: (muscle ? GROUPS.filter((g) => combo(muscle, g)) : GROUPS).map((g) => ({
				name: t.equipment.names[g],
				path: localise(muscle ? comboPath(muscle, g) : groupPath(g), lang),
				current: g === group
			}))
		}
	];
}
