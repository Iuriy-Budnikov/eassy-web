import { isLang, LANGUAGES } from '$lib/i18n/languages';
import { terms } from '$lib/server/glossary';

export const prerender = true;

/** Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`. */
export const load = ({ params }: { params: { lang?: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	return { terms: terms(lang, LANGUAGES[lang].numbers) };
};
