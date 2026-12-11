import type { Term } from '$lib/glossary';
import type { Lang } from '$lib/i18n';
import { guideFor } from '$lib/server/guides';
import { link } from '$lib/server/links';

/** One term in a language's content file; English also has its links. */
interface Entry {
	slug?: string;
	term: string;
	short: string;
	body: string[];
	related?: string[];
	links?: string[];
}

const FILES = import.meta.glob<Record<string, Entry>>('../glossary/content/*.json', {
	eager: true,
	import: 'default'
});
const content = (lang: Lang) => FILES[`../glossary/content/${lang}.json`];
const EN = content('en');

// Every language has every term, with as many paragraphs as the English;
// the build stops on one that doesn't.
for (const [file, entries] of Object.entries(FILES)) {
	for (const [id, e] of Object.entries(EN)) {
		const t = entries[id];
		if (!t || t.body.length !== e.body.length) throw new Error(`${file}: term ${id} missing or out of step`);
	}
}

/** The glossary's terms, by English id, in English order. */
export const TERM_IDS = Object.keys(EN);

/** One term in a language, or undefined if there's none by that id. */
export function term(id: string, lang: Lang): Term | undefined {
	const en = EN[id];
	if (!en) return undefined;
	const t = content(lang)[id];
	return {
		id,
		term: t.term,
		short: t.short,
		body: t.body,
		related: (en.related ?? []).map((r) => ({ id: r, term: content(lang)[r].term })),
		links: (en.links ?? []).map((l) => link(l, lang)),
		guide: guideFor(id, lang)
	};
}

/** Every term's name and definition in a language, in its alphabetical order. */
export function terms(lang: Lang, locale: string): { id: string; term: string; short: string }[] {
	return TERM_IDS.map((id) => ({ id, term: content(lang)[id].term, short: content(lang)[id].short })).sort(
		(a, b) => a.term.localeCompare(b.term, locale)
	);
}
