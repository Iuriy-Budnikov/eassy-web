import { error } from '@sveltejs/kit';

import { isLang } from '$lib/i18n/languages';
import { guide, GUIDE_IDS } from '$lib/server/guides';
import { MUSCLE_GUIDE_SLUGS, muscleGuide, muscleOfGuide } from '$lib/server/muscle-guides';
import { guidesNav } from '$lib/server/section-nav';

import type { EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () =>
	[...GUIDE_IDS, ...Object.values(MUSCLE_GUIDE_SLUGS)].map((guide) => ({ guide }));

/** A concept Guide or a "best <muscle> exercises" one. Typed by hand, as the other server loads. */
export const load = ({ params }: { params: { lang?: string; guide: string } }) => {
	const lang = isLang(params.lang) ? params.lang : 'en';
	const muscle = muscleOfGuide(params.guide);
	const nav = guidesNav(lang);
	if (muscle) return { kind: 'muscle' as const, muscleGuide: muscleGuide(muscle, lang), nav };
	const found = guide(params.guide, lang);
	if (!found) error(404, 'Not found');
	return { kind: 'concept' as const, guide: found, nav };
};
