import { isLang } from '$lib/i18n/languages';
import { exercises } from '$lib/server/exercises';

export const prerender = true;

/** The /exercises/ hub: every exercise's name, slug and main muscle. */
// Typed by hand: PageServerLoad would also demand the layout's `lang` and `m`.
export const load = ({ params }: { params: { lang?: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	return {
		items: exercises(lang).map((e) => ({
			slug: e.slug,
			name: e.name,
			muscle: e.muscles[0]?.name ?? ''
		}))
	};
};
