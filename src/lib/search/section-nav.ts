import { ALTERNATIVES, COMPARED, COMPETITOR_NAMES, ROUNDUP_IDS, type CompetitorId } from '$lib/compare/ids';
import { localise, type Lang } from '$lib/i18n';
import type { Messages } from '$lib/i18n/messages';
import { TOOLS } from '$lib/tools';

/**
 * The Section nav (GLOSSARY.md): every page in the reader's Section, beside
 * the page. The Sections built from data (Exercises, Programs, Guides,
 * Glossary) get theirs from their server load, as `data.nav`
 * ($lib/server/section-nav.ts); Tools and Compare are built here from the
 * copy. Paths are already in the page's language.
 */

export type SectionId = 'exercises' | 'programs' | 'guides' | 'glossary' | 'tools' | 'compare';

/** A group's heading, read from the copy by SectionNav.svelte. */
export type GroupId =
	| 'muscles'
	| 'equipment'
	| 'principles'
	| 'muscleGuides'
	| 'comparisons'
	| 'alternatives'
	| 'roundups';

export interface NavLink {
	name: string;
	path: string;
	/**
	 * The page this one belongs to, though not this page: an Exercise page's
	 * own, on its alternatives page. The page itself is matched by path.
	 */
	current?: boolean;
	/** Opened onto its own pages: the reader's hub, or a Tool's Lift variants. */
	children?: NavLink[];
}

export interface NavGroup {
	/** No heading for a Section with a single list. */
	id?: GroupId;
	links: NavLink[];
}

export interface SectionNav {
	section: SectionId;
	groups: NavGroup[];
}

/** Each Section's hub, by English path. */
export const SECTION_HUBS: Record<SectionId, string> = {
	exercises: '/exercises',
	programs: '/programs',
	guides: '/guides',
	glossary: '/glossary',
	tools: '/tools',
	compare: '/compare'
};

/** The Tools, the 1RM calculator opened onto its Lift variants on its own pages. */
function tools(key: string, lang: Lang, m: Messages): SectionNav {
	return {
		section: 'tools',
		groups: [
			{
				links: TOOLS.map((tool) => {
					const mine = key === tool.path || tool.variants?.some((v) => v.path === key);
					return {
						name: m.tools[tool.id].name,
						path: localise(tool.path, lang),
						children: mine
							? tool.variants?.map((v) => ({
									name: m.lifts[v.slug as 'bench' | 'squat' | 'deadlift'].short,
									path: localise(v.path, lang)
								}))
							: undefined
					};
				})
			}
		]
	};
}

/** The Comparison pages, the Alternatives pages and the Roundups, as the /compare/ hub lists them. */
function compare(lang: Lang, m: Messages): SectionNav {
	const name = (id: CompetitorId) => COMPETITOR_NAMES[id];
	return {
		section: 'compare',
		groups: [
			{
				id: 'comparisons',
				links: COMPARED.map((id) => ({
					name: m.compare.hub.vs.replace('{name}', name(id)),
					path: localise(`/compare/${id}`, lang)
				}))
			},
			{
				id: 'alternatives',
				links: (Object.keys(ALTERNATIVES) as CompetitorId[]).map((id) => ({
					name: m.compare.hub.alternativesTo.replace('{name}', name(id)),
					path: localise(`/alternatives/${id}`, lang)
				}))
			},
			{
				id: 'roundups',
				links: ROUNDUP_IDS.map((id) => ({
					name: m.roundups.items[id].crumb,
					path: localise(`/best/${id}`, lang)
				}))
			}
		]
	};
}

/**
 * The Section nav for a page built from the copy alone, by its English path,
 * or undefined: the hubs have none, being lists themselves.
 */
export function copyNav(key: string, lang: Lang, m: Messages): SectionNav | undefined {
	if (key.startsWith('/tools/')) return tools(key, lang, m);
	if (/^\/(compare|alternatives|best)\//.test(key)) return compare(lang, m);
	return undefined;
}
