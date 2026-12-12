import { page } from '$app/state';

import { LANGUAGES, type Lang } from './languages';
import type { Messages } from './messages';
import { localise } from './pages';

export { LANGUAGES, LANGS, type Lang } from './languages';
export { alternates, has, localise, lookup } from './pages';

/*
 * The current page's Site language and copy, read from the [[lang]] layout's
 * data. Call these inside components (markup, `$derived`), where `page` is
 * reactive.
 */

export const lang = (): Lang => page.data.lang ?? 'en';

export const m = (): Messages => page.data.m;

/** A page's path in the current language, by its English path. */
export const href = (key: string) => localise(key, lang());

/** `{name}` placeholders filled in: fill('Hi {name}', { name: 'Ann' }). */
export const fill = (text: string, vars: Record<string, string | number>) =>
	text.replace(/\{(\w+)\}/g, (all, key) => (key in vars ? String(vars[key]) : all));

/**
 * The longest of `variants` (longest first) that fits in `max` characters
 * once filled, else the last: a page title (60) or description (160) short
 * enough not to be cut off in search results, without cutting a name.
 */
export const fit = (variants: readonly string[], vars: Record<string, string | number>, max = 60) => {
	const filled = variants.map((v) => fill(v, vars));
	return filled.find((t) => t.length <= max) ?? filled[filled.length - 1];
};

/**
 * A title template ("{title}: the full program — eassy") filled to fit in 60
 * characters: whole, then without the brand, then only what comes before its
 * first colon. The placeholders are never cut.
 */
export const fitTitle = (template: string, vars: Record<string, string | number>) => {
	const plain = template.replace(/ — eassy$/, '');
	const head = plain.split(':')[0].replace(/[\s\u00a0\u202f]+$/, '');
	return fit([template, plain, head], vars);
};

/**
 * A page's <title>: without the trailing " — eassy" when the whole would run
 * past 60 characters, so search results show the page's own words in full.
 */
export const pageTitle = (title: string, max = 60) =>
	title.length > max && title.endsWith(' — eassy') ? title.slice(0, -' — eassy'.length) : title;

/** A number as the current language writes it: 2.5 → "2,5" in German. */
export const num = (value: number, maximumFractionDigits = 2) =>
	value.toLocaleString(LANGUAGES[lang()].numbers, { maximumFractionDigits });

/** A percentage as the language writes it: "50%", "50 %" in French and German. */
export const pct = (value: number, fractionDigits = 0) =>
	(value / 100).toLocaleString(LANGUAGES[lang()].numbers, {
		style: 'percent',
		minimumFractionDigits: fractionDigits,
		maximumFractionDigits: fractionDigits
	});

/** The form of a word for a count, by the language's plural rules. */
export function plural(count: number, forms: Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }) {
	const rule = new Intl.PluralRules(LANGUAGES[lang()].numbers).select(count);
	return forms[rule] ?? forms.other;
}

/**
 * The Site languages whose Real screens have been captured from the app in
 * that language (sentiff#91), served from `/media/<lang>/…` with the same file
 * names as the English set. Every other language shows the English screens.
 */
export const CAPTURED: Lang[] = [];

/** A Real screen's path for the current language: `/media/de/…` once captured. */
export function screen(path: string): string {
	const current = lang();
	return current !== 'en' && CAPTURED.includes(current)
		? path.replace(/^\/media\//, `/media/${current}/`)
		: path;
}
