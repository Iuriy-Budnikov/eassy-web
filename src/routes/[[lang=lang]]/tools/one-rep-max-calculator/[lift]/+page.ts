import { error } from '@sveltejs/kit';

import { LIFTS, liftBySlug } from '$lib/tools/lifts';

import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => LIFTS.map((l) => ({ lift: l.slug }));

export const load: PageLoad = ({ params }) => {
	const lift = liftBySlug(params.lift);
	if (!lift) error(404, 'Not found');
	return { lift };
};
