import type { Lang } from '$lib/i18n';
import EXERCISES from '$lib/exercises/data/exercises.json';
import TERMS from '$lib/exercises/data/terms.json';
import type { Exercise } from '$lib/exercises';

/**
 * The Exercise library's data (docs/seo-sitemap.md, Phase 2), on the server
 * only: prerendering reads it, and each page gets just its own exercise.
 *
 * Synced from the app by scripts/sync-exercises.mjs. Names and the muscle
 * and equipment terms are the app's own. The text is translated from the
 * app's English in ../exercises/i18n/<lang>.json, keyed by the English slug:
 * the app has description, breathing and safety in English only, and its
 * translated steps and tips mix formal and informal address and have typos,
 * so the site's translation wins where it has one. The build stops on an
 * exercise without one.
 */

type Raw = (typeof EXERCISES)[number];
type Tips = { formCues: string[]; commonMistakes: string[] };

/** What the site's own translations hold for one exercise. */
interface Ours {
	description: string;
	breathing: string;
	safety: string[];
	steps?: string[];
	cues?: string[];
	mistakes?: string[];
}

const I18N = import.meta.glob<Record<string, Ours>>('../exercises/i18n/*.json', {
	eager: true,
	import: 'default'
});

/** A muscle or piece of equipment by the app's name for it in a language. */
function term(kind: 'muscles' | 'equipment', key: string, lang: Lang): string {
	const found = (TERMS[kind] as Record<string, Record<Lang, string>>)[key];
	return found?.[lang] ?? key;
}

function ours(slug: string, lang: Lang): Ours | undefined {
	return I18N[`../exercises/i18n/${lang}.json`]?.[slug];
}

function view(e: Raw, lang: Lang): Exercise {
	const slug = e.slug.en;
	const own = lang === 'en' ? undefined : ours(slug, lang);
	if (lang !== 'en' && !own) throw new Error(`No ${lang} translation for exercise ${slug}`);

	// The site's own translation first: the app's are uneven (#16).
	const steps = own?.steps ?? (e.steps as Record<string, string[]>)[lang];
	const tips = (e.tips as Record<string, Tips>)[lang];
	const cues = own?.cues ?? tips?.formCues;
	const mistakes = own?.mistakes ?? tips?.commonMistakes;
	if (!steps || !cues || !mistakes) throw new Error(`No ${lang} steps or tips for exercise ${slug}`);

	return {
		slug,
		name: (e.name as Record<string, string>)[lang] ?? e.name.en,
		english: e.name.en,
		aliases: lang === 'en' ? e.aliases : [],
		description: own?.description ?? e.description,
		difficulty: e.difficulty,
		equipment: e.equipment.map((q) => term('equipment', q, lang)),
		muscles: e.muscles.map((m) => ({ name: term('muscles', m.muscle, lang), activation: m.activation })),
		reps: e.reps,
		rest: e.rest,
		steps,
		cues,
		mistakes,
		breathing: own?.breathing ?? e.breathing,
		safety: own?.safety ?? e.safety,
		popularity: e.popularity
	};
}

/** Every exercise's English slug: the Exercise pages to prerender. */
export const EXERCISE_SLUGS = EXERCISES.map((e) => e.slug.en);

/** One exercise in a language, or undefined if there is none by that slug. */
export function exercise(slug: string, lang: Lang): Exercise | undefined {
	const found = EXERCISES.find((e) => e.slug.en === slug);
	return found && view(found, lang);
}

/** Every exercise in a language, most popular first: the /exercises/ hub. */
export function exercises(lang: Lang): Exercise[] {
	return EXERCISES.map((e) => view(e, lang)).sort((a, b) => b.popularity - a.popularity);
}

