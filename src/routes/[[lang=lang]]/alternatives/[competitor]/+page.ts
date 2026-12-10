import { error } from '@sveltejs/kit';

import { ALTERNATIVES, type CompetitorId } from '$lib/compare/ids';

import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	Object.keys(ALTERNATIVES).map((competitor) => ({ competitor }));

export const load: PageLoad = ({ params }) => {
	const id = params.competitor as CompetitorId;
	if (!ALTERNATIVES[id]) error(404, 'Not found');
	return { id };
};
