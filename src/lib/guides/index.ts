import type { Lang } from '../i18n/languages';
import type { ContentLink } from '../links';

/**
 * The Guides (GLOSSARY.md; docs/seo-sitemap.md, Phase 3): long-form pages
 * on the ideas behind the app's features, written in content/en.json and
 * translated in content/<lang>.json. The text is read on the server only,
 * in $lib/server/guides.ts; slugs.json (scripts/content-slugs.mjs) holds the
 * slugs every page needs. A Guide's first term is the one it covers in depth;
 * that Term page links to it.
 */

/** The Guides hub's path segment in each language. */
export const GUIDES: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/posibnyky',
	de: '/ratgeber',
	es: '/guias',
	fr: '/guides',
	pt: '/guias'
};

/** A Guide's English path. */
export const guidePath = (id: string) => `/guides/${id}`;

/** One Guide as its page shows it, in one language. */
export interface Guide {
	id: string;
	title: string;
	description: string;
	lead: string;
	sections: { heading: string; paragraphs: string[]; list?: string[] }[];
	faq: { q: string; a: string }[];
	/** Citations, in English, with <em> for titles. */
	sources: string[];
	terms: { id: string; term: string }[];
	links: ContentLink[];
}
