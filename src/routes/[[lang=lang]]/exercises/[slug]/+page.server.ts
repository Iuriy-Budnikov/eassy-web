import { error } from '@sveltejs/kit';

import { isLang } from '$lib/i18n/languages';
import ALTERNATIVES from '$lib/exercises/data/alternatives.json';
import { pageDates } from '$lib/server/dates';
import { EXERCISE_SLUGS, exercise, exerciseFiles, similar } from '$lib/server/exercises';
import { exercisesNav } from '$lib/server/section-nav';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => EXERCISE_SLUGS.map((slug) => ({ slug }));

/** One Exercise page: the exercise in the page's language. */
// Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`.
export const load = async ({ params }: { params: { lang?: string; slug: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const found = exercise(params.slug, lang);
	if (!found) error(404, 'Not found');
	return {
		exercise: found,
		similar: similar(params.slug, lang),
		alternatives: params.slug in ALTERNATIVES.pages,
		dates: await pageDates(...exerciseFiles(params.slug, lang)),
		nav: await exercisesNav(lang, { muscle: found.main })
	};
};
