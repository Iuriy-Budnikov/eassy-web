import type { Lang } from '$lib/i18n';
import DATA from '$lib/exercises/data/exercises.json';
import TERMS from '$lib/exercises/data/terms.json';
import SEARCH from '$lib/exercises/data/search-names.json';
import type { Exercise } from '$lib/exercises';
import { groupsOf, type Group } from '$lib/exercises/equipment';
import { pageDates } from '$lib/server/dates';
import { exerciseFilters } from '$lib/server/exercise-filter';

/**
 * The Exercise library's data (docs/seo-sitemap.md, Phase 2), on the server
 * only: prerendering reads it, and each page gets just its own exercise.
 *
 * Synced from the app by scripts/sync-exercises.mjs. Names and the muscle
 * and equipment terms are the app's own. The text is translated from the
 * app's English in ../exercises/i18n/<lang>.json, keyed by the English slug:
 * the app has description, breathing and safety in English only, and its
 * translated steps and tips mix formal and informal address and have typos.
 * Indexed exercises are in every Site language and the build stops on one
 * without a translation; the rest are English only (docs/seo-sitemap.md).
 */

/** One exercise as scripts/sync-exercises.mjs writes it. */
interface Raw {
	id: string;
	slug: Partial<Record<Lang, string>> & { en: string };
	name: Partial<Record<Lang, string>> & { en: string };
	aliases: string[];
	popularity: number;
	indexed: boolean;
	difficulty: string | null;
	goals: string[];
	equipment: string[];
	muscles: { muscle: string; activation: number }[];
	reps: { min: number; max: number } | null;
	rest: { min: number; max: number } | null;
	description: string;
	breathing: string;
	safety: string[];
	steps: string[];
	cues: string[];
	mistakes: string[];
}

// Typed by hand: inferring a type from 1,742 entries is slow and loose.
const EXERCISES = DATA as unknown as Raw[];

/** What the site's own translations hold for one exercise. */
interface Ours {
	/** Only where the app gives this name to another exercise too. */
	name?: string;
	description: string;
	breathing: string;
	safety: string[];
	steps?: string[];
	cues?: string[];
	mistakes?: string[];
}

// One folder per language, in batches: merged into one map per language.
const FILES = import.meta.glob<Record<string, Ours>>('../exercises/i18n/*/*.json', {
	eager: true,
	import: 'default'
});
const I18N: Record<string, Record<string, Ours>> = {};
/** Which file holds each exercise's translation, per language, for its page's dates. */
const SOURCE: Record<string, Record<string, string>> = {};
for (const [file, entries] of Object.entries(FILES)) {
	const lang = file.split('/').at(-2)!;
	Object.assign((I18N[lang] ??= {}), entries);
	for (const slug of Object.keys(entries)) {
		(SOURCE[lang] ??= {})[slug] = file.replace('../', 'src/lib/');
	}
}

/** The files the exercise lists (library, hubs) are built from, from the repo root. */
export function exerciseListFiles(lang: Lang): string[] {
	return ['src/lib/exercises/data/exercises.json', `src/lib/i18n/messages/parts/${lang}-exercises.ts`];
}

/** The files an Exercise page is built from, from the repo root. */
export function exerciseFiles(slug: string, lang: Lang): string[] {
	const own = SOURCE[lang]?.[slug];
	return ['src/lib/exercises/data/exercises.json', ...(own ? [own] : [])];
}

/**
 * The app splits safety notes at semicolons, and a few of its notes have a
 * semicolon mid-sentence: an item starting in lower case goes back onto the
 * one before it.
 */
function notes(items: string[]): string[] {
	const out: string[] = [];
	for (const item of items) {
		if (out.length && /^\p{Ll}/u.test(item)) out[out.length - 1] += `; ${item}`;
		else out.push(item);
	}
	return out;
}

/** A muscle or piece of equipment by the app's name for it in a language. */
function term(kind: 'muscles' | 'equipment', key: string, lang: Lang): string {
	const found = (TERMS[kind] as Record<string, Record<Lang, string>>)[key];
	return found?.[lang] ?? key;
}

function ours(slug: string, lang: Lang): Ours | undefined {
	return I18N[lang]?.[slug];
}

function view(e: Raw, lang: Lang): Exercise {
	const slug = e.slug.en;
	const own = lang === 'en' ? undefined : ours(slug, lang);
	if (lang !== 'en' && !own) throw new Error(`No ${lang} translation for exercise ${slug}`);

	const steps = own?.steps ?? e.steps;
	const cues = own?.cues ?? e.cues;
	const mistakes = own?.mistakes ?? e.mistakes;

	return {
		slug,
		name: own?.name ?? e.name[lang] ?? e.name.en,
		english: e.name.en,
		aliases: lang === 'en' ? e.aliases : [],
		search: lang === 'en' ? undefined : (SEARCH.names as Record<string, Record<string, string>>)[lang]?.[slug],
		description: own?.description ?? e.description,
		difficulty: e.difficulty,
		equipment: e.equipment.map((q) => term('equipment', q, lang)),
		groups: groupsOf(e.equipment),
		muscles: e.muscles.map((m) => ({ name: term('muscles', m.muscle, lang), activation: m.activation })),
		main: e.muscles[0]?.muscle ?? null,
		reps: e.reps,
		rest: e.rest,
		steps: notes(steps),
		cues,
		mistakes,
		breathing: own?.breathing ?? e.breathing,
		safety: notes(own?.safety ?? e.safety),
		popularity: e.popularity,
		indexed: e.indexed
	};
}

/** Every exercise's English slug: the Exercise pages to prerender. */
export const EXERCISE_SLUGS = EXERCISES.map((e) => e.slug.en);

/** Whether an exercise has a page in a language: indexed ones are in all six. */
const inLanguage = (e: Raw, lang: Lang) => lang === 'en' || e.indexed;

/** One exercise in a language, or undefined if there is none by that slug. */
export function exercise(slug: string, lang: Lang): Exercise | undefined {
	const found = EXERCISES.find((e) => e.slug.en === slug);
	return found && inLanguage(found, lang) ? view(found, lang) : undefined;
}

/** The indexed exercises in a language, most popular first: the /exercises/ hub. */
export function exercises(lang: Lang): Exercise[] {
	return EXERCISES.filter((e) => e.indexed)
		.map((e) => view(e, lang))
		.sort((a, b) => b.popularity - a.popularity);
}


/**
 * A Muscle hub: the exercises whose main muscle it is, most popular first —
 * the indexed ones in the page's language, and in English the rest too.
 */
export function muscleHub(muscle: string, lang: Lang): { indexed: Exercise[]; english: Exercise[] } {
	const mine = EXERCISES.filter((e) => e.muscles[0]?.muscle === muscle).sort(
		(a, b) => b.popularity - a.popularity
	);
	return {
		indexed: mine.filter((e) => e.indexed).map((e) => view(e, lang)),
		english: lang === 'en' ? mine.filter((e) => !e.indexed).map((e) => view(e, 'en')) : []
	};
}

/**
 * An Equipment hub: the exercises that use one group of equipment, most
 * popular first, laid out as a Muscle hub is.
 */
export function equipmentHub(group: Group, lang: Lang): { indexed: Exercise[]; english: Exercise[] } {
	const mine = EXERCISES.filter((e) => groupsOf(e.equipment).includes(group)).sort(
		(a, b) => b.popularity - a.popularity
	);
	return {
		indexed: mine.filter((e) => e.indexed).map((e) => view(e, lang)),
		english: lang === 'en' ? mine.filter((e) => !e.indexed).map((e) => view(e, 'en')) : []
	};
}

/**
 * A few exercises like this one (same main muscle, sharing equipment, then
 * most popular), indexed ones first; in other languages indexed ones only.
 */
export function similar(slug: string, lang: Lang, count = 6): { slug: string; name: string }[] {
	const e = EXERCISES.find((x) => x.slug.en === slug);
	const main = e?.muscles[0]?.muscle;
	if (!e || !main) return [];
	const groups = new Set(groupsOf(e.equipment));
	const shared = (x: Raw) => groupsOf(x.equipment).filter((g) => groups.has(g)).length;
	return EXERCISES.filter(
		(x) => x !== e && x.muscles[0]?.muscle === main && (lang === 'en' || x.indexed)
	)
		.sort(
			(a, b) =>
				Number(b.indexed) - Number(a.indexed) ||
				shared(b) - shared(a) ||
				b.popularity - a.popularity
		)
		.slice(0, count)
		.map((x) => ({ slug: x.slug.en, name: own(x, lang) }));
}

/** An exercise's name in a language, the site's own where it renamed one. */
function own(e: Raw, lang: Lang): string {
	return ours(e.slug.en, lang)?.name ?? e.name[lang] ?? e.name.en;
}

/** An exercise's name in a language, or undefined if it has no page there. */
export function exerciseName(slug: string, lang: Lang): string | undefined {
	const e = EXERCISES.find((x) => x.slug.en === slug);
	return e && inLanguage(e, lang) ? own(e, lang) : undefined;
}

/**
 * A "best <muscle> exercises" pick: the indexed exercises led by that muscle,
 * strength and muscle-building ones first, then the ones that work it
 * hardest and the most popular, with no more
 * than two from any one kind of equipment so the list stays varied.
 */
export function musclePicks(
	muscle: string,
	lang: Lang,
	count = 8
): { slug: string; name: string; activation: number; equipment: string[]; difficulty: string | null }[] {
	// Strength and muscle-building exercises first: stretches and mobility
	// drills lead some muscles too, and only fill in where there are few.
	const trains = (e: Raw) => Number(e.goals.includes('Strength') || e.goals.includes('Hypertrophy'));
	const mine = EXERCISES.filter((e) => e.indexed && e.muscles[0]?.muscle === muscle).sort(
		(a, b) =>
			trains(b) - trains(a) ||
			b.muscles[0].activation - a.muscles[0].activation ||
			b.popularity - a.popularity
	);
	const perGroup = new Map<string, number>();
	const picks: Raw[] = [];
	for (const e of mine) {
		const group = groupsOf(e.equipment)[0];
		if ((perGroup.get(group) ?? 0) >= 2) continue;
		perGroup.set(group, (perGroup.get(group) ?? 0) + 1);
		picks.push(e);
		if (picks.length === count) break;
	}
	return picks.map((e) => ({
		slug: e.slug.en,
		name: own(e, lang),
		activation: e.muscles[0].activation,
		equipment: e.equipment.map((q) => term('equipment', q, lang)),
		difficulty: e.difficulty
	}));
}

/** How alike two exercises' muscle breakdowns are, from 0 to 1 (cosine similarity). */
function likeness(a: Raw, b: Raw): number {
	const va = new Map(a.muscles.map((m) => [m.muscle, m.activation]));
	const vb = new Map(b.muscles.map((m) => [m.muscle, m.activation]));
	let dot = 0;
	for (const [k, v] of va) dot += v * (vb.get(k) ?? 0);
	const norm = (v: Map<string, number>) => Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0));
	return dot / (norm(va) * norm(vb) || 1);
}

/** A swap on an alternatives page, with what it was picked on. */
export interface Swap {
	slug: string;
	name: string;
	/** How alike the muscles it works are, as a percentage. */
	match: number;
	group: string;
	equipment: string[];
	difficulty: string | null;
}

/**
 * Swaps for an exercise: indexed exercises with the same main muscle whose
 * muscle breakdown is most alike, strength and muscle-building ones only when
 * the exercise is one, no more than three with any one kind of equipment.
 */
export function swaps(slug: string, lang: Lang, count = 10): Swap[] {
	const e = EXERCISES.find((x) => x.slug.en === slug);
	if (!e?.muscles[0]) return [];
	const trains = (x: Raw) => x.goals.includes('Strength') || x.goals.includes('Hypertrophy');
	const strict = trains(e);
	const ranked = EXERCISES.filter(
		(x) =>
			x !== e &&
			x.indexed &&
			x.muscles[0]?.muscle === e.muscles[0].muscle &&
			own(x, lang) !== own(e, lang) &&
			(!strict || trains(x))
	)
		.map((x) => ({ x, like: likeness(e, x) }))
		.sort((a, b) => b.like - a.like || b.x.popularity - a.x.popularity);
	const perGroup = new Map<string, number>();
	const out: Swap[] = [];
	for (const { x, like } of ranked) {
		const group = groupsOf(x.equipment)[0];
		if ((perGroup.get(group) ?? 0) >= 3) continue;
		perGroup.set(group, (perGroup.get(group) ?? 0) + 1);
		out.push({
			slug: x.slug.en,
			name: own(x, lang),
			match: Math.round(like * 100),
			group,
			equipment: x.equipment.map((q) => term('equipment', q, lang)),
			difficulty: x.difficulty
		});
		if (out.length === count) break;
	}
	return out;
}

/** A muscle × equipment hub: the exercises led by that muscle using that equipment. */
export function comboHub(muscle: string, group: Group, lang: Lang): { indexed: Exercise[]; english: Exercise[] } {
	const mine = EXERCISES.filter(
		(e) => e.muscles[0]?.muscle === muscle && groupsOf(e.equipment).includes(group)
	).sort((a, b) => b.popularity - a.popularity);
	return {
		indexed: mine.filter((e) => e.indexed).map((e) => view(e, lang)),
		english: lang === 'en' ? mine.filter((e) => !e.indexed).map((e) => view(e, 'en')) : []
	};
}

/**
 * Every page of the Exercise library: all its exercises (each page shows its
 * own and loads the rest on scroll) and the filters.
 */
export async function libraryData(lang: Lang) {
	return {
		items: exercises(lang).map((e) => ({ slug: e.slug, name: e.name, muscle: e.muscles[0]?.name ?? '' })),
		filters: await exerciseFilters(lang),
		dates: await pageDates(...exerciseListFiles(lang))
	};
}
