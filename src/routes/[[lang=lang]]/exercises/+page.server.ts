import { isLang } from '$lib/i18n/languages';
import { libraryData } from '$lib/server/exercises';

export const prerender = true;

/** The Exercise library's first page. */
// Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`.
export const load = async ({ params }: { params: { lang?: string } }) =>
	libraryData(isLang(params.lang) ? params.lang : 'en');
