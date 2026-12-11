import { fill, lang, m } from '$lib/i18n';
import { COMBO_KEYS, comboPath, type Muscle } from '.';
import { groupPath, type Group } from './equipment';

/**
 * A muscle × equipment hub's title in the current language: English puts the
 * equipment first ("Dumbbell chest exercises"), the others after the Muscle
 * hub's title ("Brustübungen mit Kurzhanteln"). Call it inside a component.
 */
export function comboTitle(muscle: string, group: string): string {
	const t = m().exercises;
	const hub = t.muscle.titles[muscle as keyof typeof t.muscle.titles];
	return fill(t.combo.title, {
		equipment: t.combo.with[group as keyof typeof t.combo.with],
		muscle: lang() === 'en' ? hub.charAt(0).toLowerCase() + hub.slice(1) : hub
	});
}

/** The combination hubs for a muscle or for a piece of equipment, as links. */
export function combosFor(by: { muscle?: string; group?: string }) {
	return COMBO_KEYS.filter((k) => {
		const [muscle, group] = k.split('/');
		return (!by.muscle || muscle === by.muscle) && (!by.group || group === by.group);
	}).map((k) => {
		const [muscle, group] = k.split('/');
		return { key: comboPath(muscle as Muscle, group), title: comboTitle(muscle, group) };
	});
}

export { groupPath, type Group };
