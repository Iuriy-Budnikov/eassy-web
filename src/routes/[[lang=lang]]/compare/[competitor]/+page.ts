import { error } from '@sveltejs/kit';

import { COMPARED, type CompetitorId } from '$lib/compare/ids';

import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => COMPARED.map((competitor) => ({ competitor }));

export const load: PageLoad = ({ params }) => {
	const id = params.competitor as CompetitorId;
	if (!COMPARED.includes(id)) error(404, 'Not found');
	return { id };
};
