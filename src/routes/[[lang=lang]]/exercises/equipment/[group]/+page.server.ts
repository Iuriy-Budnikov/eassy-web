import { error } from '@sveltejs/kit';

import { GROUPS, type Group } from '$lib/exercises/equipment';
import { pageDates } from '$lib/server/dates';
import { isLang } from '$lib/i18n/languages';
import { exerciseListFiles, equipmentHub } from '$lib/server/exercises';
import { exerciseFilters } from '$lib/server/exercise-filter';
import { exercisesNav } from '$lib/server/section-nav';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => GROUPS.map((group) => ({ group }));

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = async ({ params }: { params: { lang?: string; group: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const group = params.group as Group;
	if (!GROUPS.includes(group)) error(404, 'Not found');
	const hub = equipmentHub(group, lang);
	return {
		group,
		items: hub.indexed.map((e) => ({ slug: e.slug, name: e.name, muscle: e.muscles[0]?.name })),
		english: hub.english.map((e) => ({ slug: e.slug, name: e.name })),
		nav: await exercisesNav(lang, { group }),
		filters: await exerciseFilters(lang, { group }),
		dates: await pageDates(...exerciseListFiles(lang))
	};
};
