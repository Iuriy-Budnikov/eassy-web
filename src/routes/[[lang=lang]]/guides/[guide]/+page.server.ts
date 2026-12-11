import { error } from '@sveltejs/kit';

import { isLang } from '$lib/i18n/languages';
import { guide, GUIDE_IDS } from '$lib/server/guides';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => GUIDE_IDS.map((guide) => ({ guide }));

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = ({ params }: { params: { lang?: string; guide: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const found = guide(params.guide, lang);
	if (!found) error(404, 'Not found');
	return { guide: found };
};
