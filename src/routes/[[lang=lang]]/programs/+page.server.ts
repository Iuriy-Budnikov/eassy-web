import { isLang } from '$lib/i18n/languages';
import { programs } from '$lib/server/programs';

export const prerender = true;

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = ({ params }: { params: { lang?: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	return { programs: programs(lang) };
};
