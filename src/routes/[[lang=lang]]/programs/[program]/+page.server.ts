import { error } from '@sveltejs/kit';

import { isLang } from '$lib/i18n/languages';
import { pageDates } from '$lib/server/dates';
import { program, PROGRAM_IDS } from '$lib/server/programs';
import { programsNav } from '$lib/server/section-nav';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => PROGRAM_IDS.map((program) => ({ program }));

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = async ({ params }: { params: { lang?: string; program: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const found = program(params.program, lang);
	if (!found) error(404, 'Not found');
	const dates = await pageDates(
		'src/lib/programs/content/en.json',
		`src/lib/programs/content/${lang}.json`
	);
	return { program: found, nav: programsNav(lang), dates };
};
