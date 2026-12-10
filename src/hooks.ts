import type { Reroute } from '@sveltejs/kit';

import { lookup } from '$lib/i18n/pages';

/**
 * A Language version's translated path renders the English route under its
 * prefix: `/de/rechner/hantelscheiben-rechner` → `/de/tools/plate-calculator`
 * (docs/adr/0003-language-url-scheme.md). The URL the reader sees is unchanged.
 */
export const reroute: Reroute = ({ url }) => {
	const page = lookup(url.pathname);
	if (!page || page.lang === 'en') return;
	return page.key === '/' ? `/${page.lang}` : `/${page.lang}${page.key}`;
};
