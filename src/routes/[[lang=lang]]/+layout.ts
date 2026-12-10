import { isLang } from '$lib/i18n/languages';
import { loadMessages } from '$lib/i18n/messages';

import type { LayoutLoad } from './$types';

export const prerender = true;

export const load: LayoutLoad = async ({ params }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	return { lang, m: await loadMessages(lang) };
};
