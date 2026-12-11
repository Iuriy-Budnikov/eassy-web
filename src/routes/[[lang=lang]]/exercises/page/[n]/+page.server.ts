import { error } from '@sveltejs/kit';

import { LIBRARY_PAGES } from '$lib/exercises';
import { isLang } from '$lib/i18n/languages';
import { libraryData } from '$lib/server/exercises';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	Array.from({ length: LIBRARY_PAGES - 1 }, (_, i) => ({ n: String(i + 2) }));

/** A later page of the Exercise library: page 1 is /exercises itself. */
// Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`.
export const load = async ({ params }: { params: { lang?: string; n: string } }) => {
	const n = Number(params.n);
	if (!/^\d+$/.test(params.n) || n < 2 || n > LIBRARY_PAGES) error(404, 'Not found');
	return { n, ...(await libraryData(isLang(params.lang) ? params.lang : 'en')) };
};
