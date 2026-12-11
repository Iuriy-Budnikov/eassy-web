import type { Lang } from '$lib/i18n';
import { musclePicks } from '$lib/server/exercises';
import SLUGS from '$lib/guides/muscles/slugs.json';

/**
 * The "best <muscle> exercises" Guides: an intro and questions written per
 * muscle (../guides/muscles/<lang>.json) around a pick made from the app's
 * exercise data (musclePicks), keyed by the app's muscle name.
 */

interface Entry {
	slug?: string;
	title: string;
	description: string;
	intro: string[];
	faq: { q: string; a: string }[];
}

const FILES = import.meta.glob<Record<string, Entry>>('../guides/muscles/*.json', {
	eager: true,
	import: 'default'
});
const content = (lang: Lang) => FILES[`../guides/muscles/${lang}.json`];
const EN = content('en');

for (const [file, entries] of Object.entries(FILES)) {
	if (file.endsWith('slugs.json')) continue;
	for (const [muscle, e] of Object.entries(EN)) {
		const t = entries[muscle];
		if (!t || t.intro.length !== e.intro.length || t.faq.length !== e.faq.length) {
			throw new Error(`${file}: muscle Guide ${muscle} missing or out of step`);
		}
	}
}

const PAGES = SLUGS.pages as Record<string, string[]>;

/** Each muscle Guide's English slug, by the app's muscle name. */
export const MUSCLE_GUIDE_SLUGS = Object.fromEntries(Object.entries(PAGES).map(([m, s]) => [m, s[0]]));

/** The muscle a Guide's English slug is about, if it's a muscle Guide. */
export const muscleOfGuide = (slug: string) =>
	Object.keys(PAGES).find((m) => PAGES[m][0] === slug);

/** One muscle Guide in a language. */
export function muscleGuide(muscle: string, lang: Lang) {
	const t = content(lang)[muscle];
	return {
		muscle,
		slug: PAGES[muscle][0],
		title: t.title,
		description: t.description,
		intro: t.intro,
		faq: t.faq,
		picks: musclePicks(muscle, lang)
	};
}

/** Every muscle Guide's title in a language, in English order. */
export const muscleGuides = (lang: Lang) =>
	Object.keys(EN).map((m) => ({ muscle: m, slug: PAGES[m][0], title: content(lang)[m].title }));
