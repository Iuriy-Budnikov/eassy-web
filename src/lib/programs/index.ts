import type { Lang } from '../i18n/languages';

/**
 * The Program pages (docs/seo-sitemap.md, Phase 3): well-known training
 * programs written here as facts (days, exercises, sets and reps, how to
 * progress, and the author and source where a program has one) in
 * content/en.json, translated in content/<lang>.json. The text is read on the
 * server only, in $lib/server/programs.ts.
 */

/** The Programs hub's path segment in each language. */
export const PROGRAMS: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/prohramy',
	de: '/trainingsplaene',
	es: '/rutinas',
	fr: '/programmes',
	pt: '/planos-de-treino'
};

/** A Program page's English path. */
export const programPath = (id: string) => `/programs/${id}`;

/** One program as its page shows it, in one language. */
export interface Program {
	id: string;
	title: string;
	description: string;
	lead: string;
	schedule: string;
	days: { name: string; exercises: { slug: string; name: string; sets: string; note?: string }[] }[];
	progression: string[];
	faq: { q: string; a: string }[];
	author: string | null;
	/** A citation, in English, with <em> for titles. */
	source: string | null;
	daysPerWeek: number;
	level: 'Beginner' | 'Intermediate';
}
