import { error } from '@sveltejs/kit';

import PAGES from '$lib/exercises/data/alternatives.json';
import { pageDates } from '$lib/server/dates';
import { isLang } from '$lib/i18n/languages';
import { exercise, exerciseFiles, swaps } from '$lib/server/exercises';
import { exercisesNav } from '$lib/server/section-nav';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => Object.keys(PAGES.pages).map((slug) => ({ slug }));

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = async ({ params }: { params: { lang?: string; slug: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const found = params.slug in PAGES.pages ? exercise(params.slug, lang) : undefined;
	if (!found) error(404, 'Not found');
	return {
		exercise: { slug: found.slug, name: found.name, muscle: found.muscles[0]?.name ?? '' },
		swaps: swaps(params.slug, lang),
		nav: await exercisesNav(lang, { muscle: found.main, own: found.slug }),
		dates: await pageDates(
			...exerciseFiles(params.slug, lang),
			'src/lib/exercises/data/alternatives.json'
		)
	};
};
