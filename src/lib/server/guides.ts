import type { Guide } from '$lib/guides';
import type { Lang } from '$lib/i18n';
import { link } from '$lib/server/links';

/** One Guide in a language's content file; English also has what isn't translated. */
interface Entry {
	slug?: string;
	title: string;
	description: string;
	lead: string;
	sections: Guide['sections'];
	faq: Guide['faq'];
	sources?: string[];
	terms?: string[];
	links?: string[];
}

const FILES = import.meta.glob<Record<string, Entry>>('../guides/content/*.json', {
	eager: true,
	import: 'default'
});
const content = (lang: Lang) => FILES[`../guides/content/${lang}.json`];
const EN = content('en');
const TERMS = import.meta.glob<Record<string, { term: string }>>('../glossary/content/*.json', {
	eager: true,
	import: 'default'
});

// Every language has every Guide in the same shape as the English; the build
// stops on one that doesn't.
const shape = (e: Entry) =>
	JSON.stringify([e.sections.map((s) => [s.paragraphs.length, s.list?.length ?? 0]), e.faq.length]);
for (const [file, entries] of Object.entries(FILES)) {
	for (const [id, e] of Object.entries(EN)) {
		const t = entries[id];
		if (!t || shape(t) !== shape(e)) throw new Error(`${file}: Guide ${id} missing or out of step`);
	}
}

/** The Guides, by English id, in English order. */
export const GUIDE_IDS = Object.keys(EN);

/** One Guide in a language, or undefined if there's none by that id. */
export function guide(id: string, lang: Lang): Guide | undefined {
	const en = EN[id];
	if (!en) return undefined;
	const t = content(lang)[id];
	const terms = TERMS[`../glossary/content/${lang}.json`];
	return {
		id,
		title: t.title,
		description: t.description,
		lead: t.lead,
		sections: t.sections,
		faq: t.faq,
		sources: en.sources ?? [],
		terms: (en.terms ?? []).map((r) => ({ id: r, term: terms[r].term })),
		links: (en.links ?? []).map((l) => link(l, lang))
	};
}

/** Every Guide's title and description in a language, in English order. */
export function guides(lang: Lang): { id: string; title: string; description: string }[] {
	return GUIDE_IDS.map((id) => ({ id, title: content(lang)[id].title, description: content(lang)[id].description }));
}

/** The Guide that covers a term in depth (its first term), if any. */
export function guideFor(termId: string, lang: Lang): { id: string; title: string } | undefined {
	const id = GUIDE_IDS.find((g) => EN[g].terms?.[0] === termId);
	return id ? { id, title: content(lang)[id].title } : undefined;
}
