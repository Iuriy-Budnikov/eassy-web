import { error } from '@sveltejs/kit';

import { ROUNDUP_IDS, type RoundupId } from '$lib/compare/ids';

import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => ROUNDUP_IDS.map((roundup) => ({ roundup }));

export const load: PageLoad = ({ params }) => {
	const id = params.roundup as RoundupId;
	if (!ROUNDUP_IDS.includes(id)) error(404, 'Not found');
	return { id };
};
