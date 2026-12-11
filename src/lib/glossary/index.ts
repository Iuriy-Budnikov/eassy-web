import type { Lang } from '../i18n/languages';
import type { ContentLink } from '../links';

/**
 * The glossary (docs/seo-sitemap.md, Phase 3): a Term page for each term in
 * content/en.json, translated in content/<lang>.json. A Term page is a short
 * definition that links to related terms, tools and Feature landings; it
 * never targets a Guide's keyword. The text is read on the server only, in
 * $lib/server/glossary.ts; slugs.json (scripts/content-slugs.mjs) holds the
 * slugs every page needs.
 */

/** The glossary hub's path segment in each language. */
export const GLOSSARY: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/hlosarii',
	de: '/glossar',
	es: '/glosario',
	fr: '/glossaire',
	pt: '/glossario'
};

/** A Term page's English path. */
export const termPath = (id: string) => `/glossary/${id}`;

/** One term as its page shows it, in one language. */
export interface Term {
	id: string;
	term: string;
	short: string;
	body: string[];
	related: { id: string; term: string }[];
	links: ContentLink[];
	/** The Guide that covers the idea in depth, if one does. */
	guide?: { id: string; title: string };
}
