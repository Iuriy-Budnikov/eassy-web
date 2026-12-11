import { MUSCLES, musclePath } from '$lib/exercises';
import { GROUPS, groupPath, type Group } from '$lib/exercises/equipment';
import { guidePath } from '$lib/guides';
import { LANGUAGES, type Lang } from '$lib/i18n/languages';
import { localise } from '$lib/i18n/pages';
import { programPath } from '$lib/programs';
import type { NavLink, SectionNav } from '$lib/search/section-nav';
import { equipmentHub, muscleHub } from '$lib/server/exercises';
import { terms } from '$lib/server/glossary';
import { guides } from '$lib/server/guides';
import { muscleGuides } from '$lib/server/muscle-guides';
import { programs } from '$lib/server/programs';
import { loadMessages } from '$lib/i18n/messages';

/**
 * The Section nav (GLOSSARY.md) of the Sections built from data, for their
 * server loads to return as `nav`. See $lib/search/section-nav.ts.
 */

/** A hub's exercises, the indexed ones first as the hub lists them. */
const listed = (hub: { indexed: { slug: string; name: string }[]; english: { slug: string; name: string }[] }, lang: Lang) =>
	[...hub.indexed, ...hub.english].map((e) => ({ name: e.name, path: localise(`/exercises/${e.slug}`, lang) }));

/**
 * The Exercises Section: the Muscle hubs and the Equipment hubs, the reader's
 * own opened onto its exercises. `own` names the exercise this page belongs
 * to without being it (an alternatives page's).
 */
export async function exercisesNav(
	lang: Lang,
	open: { muscle?: string | null; group?: Group; own?: string }
): Promise<SectionNav> {
	const m = await loadMessages(lang);
	const t = m.exercises;
	const mark = (links: NavLink[]) =>
		open.own ? links.map((l) => (l.path === localise(`/exercises/${open.own}`, lang) ? { ...l, current: true } : l)) : links;
	return {
		section: 'exercises',
		groups: [
			{
				id: 'muscles',
				links: MUSCLES.map((muscle) => ({
					name: t.muscle.titles[muscle],
					path: localise(musclePath(muscle), lang),
					children: open.muscle === muscle ? mark(listed(muscleHub(muscle, lang), lang)) : undefined
				}))
			},
			{
				id: 'equipment',
				links: GROUPS.map((group) => ({
					name: t.equipment.titles[group],
					path: localise(groupPath(group), lang),
					children: open.group === group && !open.muscle ? listed(equipmentHub(group, lang), lang) : undefined
				}))
			}
		]
	};
}

/** The Program pages, in the hub's order. */
export function programsNav(lang: Lang): SectionNav {
	return {
		section: 'programs',
		groups: [{ links: programs(lang).map((p) => ({ name: p.title, path: localise(programPath(p.id), lang) })) }]
	};
}

/** The concept Guides, then the "best <muscle> exercises" ones, as the hub lists them. */
export function guidesNav(lang: Lang): SectionNav {
	return {
		section: 'guides',
		groups: [
			{
				id: 'principles',
				links: guides(lang).map((g) => ({ name: g.title, path: localise(guidePath(g.id), lang) }))
			},
			{
				id: 'muscleGuides',
				links: muscleGuides(lang).map((g) => ({ name: g.title, path: localise(`/guides/${g.slug}`, lang) }))
			}
		]
	};
}

/** The Term pages, in the language's alphabetical order. */
export function glossaryNav(lang: Lang): SectionNav {
	return {
		section: 'glossary',
		groups: [
			{
				links: terms(lang, LANGUAGES[lang].numbers).map((t) => ({
					name: t.term,
					path: localise(`/glossary/${t.id}`, lang)
				}))
			}
		]
	};
}
