import { error } from '@sveltejs/kit';

import { COMBO_KEYS, muscleBySlug, musclePath, type Muscle } from '$lib/exercises';
import type { Group } from '$lib/exercises/equipment';
import { pageDates } from '$lib/server/dates';
import { isLang } from '$lib/i18n/languages';
import { exerciseListFiles, comboHub } from '$lib/server/exercises';
import { exerciseFilters } from '$lib/server/exercise-filter';
import { exercisesNav } from '$lib/server/section-nav';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	COMBO_KEYS.map((key) => {
		const [muscle, group] = key.split('/');
		return { muscle: musclePath(muscle as Muscle).split('/').at(-1)!, group };
	});

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = async ({ params }: { params: { lang?: string; muscle: string; group: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const muscle = muscleBySlug(params.muscle);
	if (!muscle || !COMBO_KEYS.includes(`${muscle}/${params.group}`)) error(404, 'Not found');
	const group = params.group as Group;
	const hub = comboHub(muscle, group, lang);
	return {
		muscle,
		group,
		items: hub.indexed.map((e) => ({ slug: e.slug, name: e.name, difficulty: e.difficulty })),
		english: hub.english.map((e) => ({ slug: e.slug, name: e.name })),
		nav: await exercisesNav(lang, { muscle }),
		filters: await exerciseFilters(lang, { muscle, group }),
		dates: await pageDates(...exerciseListFiles(lang))
	};
};
