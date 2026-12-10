import type { Handle } from '@sveltejs/kit';

import { LANGUAGES, isLang } from '$lib/i18n/languages';

/** Sets `<html lang>` to the page's Site language. */
export const handle: Handle = ({ event, resolve }) => {
	const lang = isLang(event.params.lang) ? event.params.lang : 'en';
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', LANGUAGES[lang].tag)
	});
};
