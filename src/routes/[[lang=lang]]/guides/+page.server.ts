import { isLang } from '$lib/i18n/languages';
import { guides } from '$lib/server/guides';
import { muscleGuides } from '$lib/server/muscle-guides';

export const prerender = true;

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = ({ params }: { params: { lang?: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	return { guides: guides(lang), muscles: muscleGuides(lang) };
};
