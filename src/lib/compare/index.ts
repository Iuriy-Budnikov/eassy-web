import { fit, href, type Lang } from '$lib/i18n';

import { COMPETITOR_NAMES, type CompetitorId } from './ids';
import type { App, Fact, FactKey } from './types';

export {
	ALTERNATIVES,
	COMPARED,
	COMPETITOR_NAMES,
	COMPETITOR_IDS,
	ROUNDUP_IDS,
	type CompetitorId,
	type RoundupId
} from './ids';
export { ROUNDUPS } from './roundups';
export { FACT_KEYS, type App, type Fact, type FactKey } from './types';

/**
 * The competitor dataset (docs/seo-sitemap.md): one JSON file per app in
 * ./data, eassy's included, every fact with its source and the date it was
 * checked. Facts are written in English; ./i18n/<lang>.json holds their
 * translations, keyed `<app>.<fact>` and `<app>.strengths.<n>` /
 * `<app>.painPoints.<n>`, and a fact without one shows in English.
 */
const DATA = import.meta.glob<App>('./data/*.json', { eager: true, import: 'default' });
const I18N = import.meta.glob<Record<string, string>>('./i18n/*.json', {
	eager: true,
	import: 'default'
});

// A fact the pages show must say where it's stated and when that was read;
// the build stops on one that doesn't.
for (const [file, a] of Object.entries(DATA)) {
	for (const f of [...Object.values(a.facts), ...a.strengths, ...a.painPoints]) {
		if (f.value === 'Unknown') continue;
		if (!/^https:\/\//.test(f.source) || !/^\d{4}-\d{2}-\d{2}$/.test(f.checked)) {
			throw new Error(`${file}: "${f.value}" needs a source URL and a checked date`);
		}
	}
}

// The names kept beside the ids match the data.
for (const [id, name] of Object.entries(COMPETITOR_NAMES)) {
	if (DATA[`./data/${id}.json`]?.name !== name) throw new Error(`COMPETITOR_NAMES.${id} isn't the data's name`);
}

export function app(id: CompetitorId | 'eassy'): App {
	const found = DATA[`./data/${id}.json`];
	if (!found) throw new Error(`No data for ${id}`);
	return found;
}

/** A fact's text in a language. */
export function say(lang: Lang, key: string, fact: Fact): string {
	return (lang !== 'en' && I18N[`./i18n/${lang}.json`]?.[key]) || fact.value;
}

/** Keys for a fact, a strength and a pain point, as ./i18n has them. */
export const factKey = (id: string, key: FactKey) => `${id}.${key}`;
export const listKey = (id: string, list: 'strengths' | 'painPoints', n: number) =>
	`${id}.${list}.${n}`;

/** The latest date any of these apps' facts were checked. */
export function lastChecked(...apps: App[]): string {
	return apps
		.flatMap((a) => [...Object.values(a.facts), ...a.strengths, ...a.painPoints])
		.map((f) => f.checked)
		.sort()
		.at(-1)!;
}

/** A date as the language writes it in full: "11 December 2026". */
export function longDate(iso: string, tag: string): string {
	return new Date(`${iso}T12:00:00Z`).toLocaleDateString(tag, {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
}

/**
 * A fact's source as link attributes. One of eassy's own pages is an ordinary
 * internal link, to that page in the reader's language; anyone else's opens
 * in a new tab and passes no ranking.
 */
export function sourceLink(url: string) {
	const own = /^https:\/\/eassy\.app(\/[^?#]*)?$/.exec(url);
	if (own) return { href: href(own[1] ?? '/') };
	return { href: url, rel: 'nofollow noopener', target: '_blank' };
}

/**
 * A page description that ends on where the facts come from and when they
 * were checked ("…, from each app’s own pages. Last checked {date}."). When
 * it would run past 160 characters the date goes, then the source clause:
 * the page itself shows both.
 */
export function datedDescription(template: string, vars: Record<string, string>) {
	const undated = template.replace(/\s+[^.]*\{date\}\.$/, '');
	return fit([template, undated, undated.replace(/,[^,]*\.$/, '.')], vars, 160);
}
