import { fill, lang, m } from '$lib/i18n';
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

export { groupPath, type Group };
