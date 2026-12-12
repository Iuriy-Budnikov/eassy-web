import { error } from '@sveltejs/kit';

import { pageDates } from '$lib/server/dates';
import { isLang } from '$lib/i18n/languages';
import { term, TERM_IDS } from '$lib/server/glossary';
import { glossaryNav } from '$lib/server/section-nav';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => TERM_IDS.map((term) => ({ term }));

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = async ({ params }: { params: { lang?: string; term: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const found = term(params.term, lang);
	if (!found) error(404, 'Not found');
	const dates = await pageDates('src/lib/glossary/content/en.json', `src/lib/glossary/content/${lang}.json`);
	return { term: found, nav: glossaryNav(lang), dates };
};
