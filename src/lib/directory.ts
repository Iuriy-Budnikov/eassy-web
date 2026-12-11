import { APP_STORE_URL } from '$lib';
import { COMPARED, COMPETITOR_NAMES, ROUNDUP_IDS } from '$lib/compare/ids';
import { FEATURES } from '$lib/features';
import { fill, has, href, localise, lookup, m, type Lang } from '$lib/i18n';
import type { Crumb } from '$lib/search/site';
import { TOOLS } from '$lib/tools';

export type DirectoryLink = { name: string; path: string; reload?: boolean; store?: boolean };
export type DirectoryColumn = { heading: string; links: DirectoryLink[] };

/**
 * The Footer directory's columns (GLOSSARY.md), one per Section or part of
 * the site, in the current language. The Site menu shows the same columns.
 */
export function directory(): DirectoryColumn[] {
	const c = m();
	const t = c.common.footer;
	return [
		{
			heading: 'eassy',
			links: [
				{ name: t.watch, path: href('/apple-watch') },
				...FEATURES.map((f) => ({ name: c.features[f.id].name, path: href(f.path) })),
				{ name: c.free.name, path: href('/free-workout-tracker') }
			]
		},
		{
			heading: t.training,
			// Hubs with a server load: a full page load (scripts/strip-page-data.mjs).
			links: [
				{ name: c.exercises.hub.crumb, path: href('/exercises'), reload: true },
				{ name: c.programs.hub.crumb, path: href('/programs'), reload: true },
				{ name: c.guides.hub.crumb, path: href('/guides'), reload: true },
				{ name: c.glossary.hub.crumb, path: href('/glossary'), reload: true }
			]
		},
		{
			heading: t.tools,
			links: TOOLS.map((tool) => ({ name: c.tools[tool.id].name, path: href(tool.path) }))
		},
		{
			heading: c.compare.hub.crumb,
			links: [
				{ name: c.compare.hub.heading.replace(/[.。]$/, ''), path: href('/compare') },
				...COMPARED.map((id) => ({
					name: fill(c.compare.hub.vs, { name: COMPETITOR_NAMES[id] }),
					path: href(`/compare/${id}`)
				}))
			]
		},
		{
			heading: c.roundups.hub,
			links: ROUNDUP_IDS.map((id) => ({ name: c.roundups.items[id].crumb, path: href(`/best/${id}`) }))
		},
		{
			heading: t.support,
			links: [
				{ name: t.support, path: href('/support') },
				{ name: `${c.common.badge.kicker} ${c.common.badge.wordmark}`, path: APP_STORE_URL, store: true }
			]
		}
	];
}

/**
 * The same page in a language, for the Language switcher; its hub when the
 * page is English only (an unindexed exercise), else the homepage.
 */
export function languageHref(pathname: string, l: Lang): string {
	const key = lookup(pathname)?.key ?? '/';
	return localise(has(key, l) ? key : key.startsWith('/exercises/') ? '/exercises' : '/', l);
}

/** Remembered so the homepage stops redirecting by browser language. */
export function chooseLanguage(chosen: string) {
	document.cookie = `eassy_lang=${chosen}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
}

/**
 * The crumbs after the logo, in the header and the footer: SearchPage's own
 * (without the homepage, which the logo stands for), or this page's name for
 * the pages one level down that have no crumbs of their own.
 */
export function trail(pathname: string, crumbs?: Crumb[]): Crumb[] {
	if (crumbs) return crumbs.slice(1);
	const c = m();
	const t = c.common.footer;
	const key = lookup(pathname)?.key ?? '/';
	const names: Record<string, string> = {
		'/apple-watch': t.watch,
		'/free-workout-tracker': c.free.name,
		'/support': t.support,
		'/privacy-policy': t.privacy,
		'/terms-and-conditions': t.terms,
		...Object.fromEntries(FEATURES.map((f) => [f.path, c.features[f.id].name]))
	};
	return key in names ? [{ name: names[key], path: href(key) }] : [];
}
