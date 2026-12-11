import type { Lang } from '$lib/i18n';
import type { Program } from '$lib/programs';
import { exerciseName } from '$lib/server/exercises';

interface Entry {
	slug?: string;
	title: string;
	description: string;
	lead: string;
	schedule: string;
	days: { name: string; exercises?: { slug: string; sets: string; note?: string }[] }[];
	progression: string[];
	faq: { q: string; a: string }[];
	author?: string | null;
	source?: string | null;
	daysPerWeek?: number;
	level?: Program['level'];
}

const FILES = import.meta.glob<Record<string, Entry>>('../programs/content/*.json', {
	eager: true,
	import: 'default'
});
const content = (lang: Lang) => FILES[`../programs/content/${lang}.json`];
const EN = content('en');

// Every language has every program in the English shape; the build stops on
// one that doesn't.
for (const [file, entries] of Object.entries(FILES)) {
	for (const [id, e] of Object.entries(EN)) {
		const t = entries[id];
		const same =
			t &&
			t.days.length === e.days.length &&
			t.progression.length === e.progression.length &&
			t.faq.length === e.faq.length;
		if (!same) throw new Error(`${file}: program ${id} missing or out of step`);
	}
}

/** The programs, by English id, in English order. */
export const PROGRAM_IDS = Object.keys(EN);

/** One program in a language, or undefined if there's none by that id. */
export function program(id: string, lang: Lang): Program | undefined {
	const en = EN[id];
	if (!en) return undefined;
	const t = content(lang)[id];
	return {
		id,
		title: t.title,
		description: t.description,
		lead: t.lead,
		schedule: t.schedule,
		days: en.days.map((d, i) => ({
			name: t.days[i].name,
			exercises: (d.exercises ?? []).map((x) => {
				const name = exerciseName(x.slug, lang);
				if (!name) throw new Error(`Program ${id}: no ${lang} Exercise page for ${x.slug}`);
				return { ...x, name };
			})
		})),
		progression: t.progression,
		faq: t.faq,
		author: en.author ?? null,
		source: en.source ?? null,
		daysPerWeek: en.daysPerWeek ?? 3,
		level: en.level ?? 'Beginner'
	};
}

/** Every program's card on the hub, in English order. */
export function programs(lang: Lang) {
	return PROGRAM_IDS.map((id) => ({
		id,
		title: content(lang)[id].title,
		description: content(lang)[id].description,
		daysPerWeek: EN[id].daysPerWeek ?? 3,
		level: EN[id].level ?? 'Beginner'
	}));
}

/** A program's title in a language, for links to it. */
export const programTitle = (id: string, lang: Lang) => content(lang)[id]?.title;
