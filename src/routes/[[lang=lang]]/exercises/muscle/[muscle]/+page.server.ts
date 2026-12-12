import { error } from '@sveltejs/kit';

import { MUSCLES, muscleBySlug, musclePath } from '$lib/exercises';
import { pageDates } from '$lib/server/dates';
import { isLang } from '$lib/i18n/languages';
import { exerciseListFiles, muscleHub } from '$lib/server/exercises';
import { muscleGuides } from '$lib/server/muscle-guides';
import { exerciseFilters } from '$lib/server/exercise-filter';
import { exercisesNav } from '$lib/server/section-nav';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	MUSCLES.map((m) => ({ muscle: musclePath(m).split('/').at(-1)! }));

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = async ({ params }: { params: { lang?: string; muscle: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const muscle = muscleBySlug(params.muscle);
	if (!muscle) error(404, 'Not found');
	const hub = muscleHub(muscle, lang);
	return {
		muscle,
		items: hub.indexed.map((e) => ({ slug: e.slug, name: e.name, difficulty: e.difficulty })),
		english: hub.english.map((e) => ({ slug: e.slug, name: e.name })),
		guide: muscleGuides(lang).find((g) => g.muscle === muscle),
		nav: await exercisesNav(lang, { muscle }),
		filters: await exerciseFilters(lang, { muscle }),
		dates: await pageDates(...exerciseListFiles(lang))
	};
};
