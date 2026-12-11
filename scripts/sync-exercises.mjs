#!/usr/bin/env node
/**
 * Syncs the Exercise library (docs/seo-sitemap.md, Phase 2) from the app.
 *
 *   node scripts/sync-exercises.mjs [path/to/sentiff]
 *
 * Reads the app's exercise data (`scripts/exercises.json`), its exercise
 * images (`fitness/images/<id>/1_original.png`) and its translations
 * (`eassy/Localizable.xcstrings`), and writes:
 *
 * - src/lib/exercises/data/exercises.json — the exercises the site shows,
 *   with only the fields the pages use, and a slug per Site language made
 *   from the app's own exercise name (Ukrainian transliterated, KMU 2010;
 *   docs/adr/0003-language-url-scheme.md);
 * - src/lib/exercises/data/slugs.json — each exercise's and Muscle hub's slug
 *   per language;
 * - src/lib/exercises/data/terms.json — the app's names for muscles and
 *   equipment in each language;
 * - static/media/exercises/<slug>-{480,960}.webp — each image re-encoded,
 *   skipped when it already exists (needs `cwebp`).
 *
 * Only the app's English text is kept: the site translates it itself, in
 * src/lib/exercises/i18n/<lang>/*.json, which this script never touches.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { groupsOf } from '../src/lib/exercises/equipment.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SENTIFF = resolve(process.argv[2] ?? join(ROOT, '..', 'sentiff'));
const LANGS = ['uk', 'de', 'es', 'fr', 'pt'];
const SIZES = [480, 960];

/**
 * Every exercise in the app gets an Exercise page. Those with popularityScore
 * ≥ 7, or whose name has search volume, are indexed and come in every Site
 * language; the rest are English only and `noindex` (docs/seo-sitemap.md).
 */
const INDEXED = 7;

// …or when its name has search volume: an Ahrefs check of the English-only
// exercises' names (data/search-volume.json, by English slug).
const VOLUME = JSON.parse(readFileSync(join(ROOT, 'src/lib/exercises/data/search-volume.json'), 'utf8'));

const all = JSON.parse(readFileSync(join(SENTIFF, 'scripts/exercises.json'), 'utf8'));
const strings = JSON.parse(readFileSync(join(SENTIFF, 'eassy/Localizable.xcstrings'), 'utf8')).strings;

// Most popular first, so the plainest slug goes to the exercise people
// search for when two names collide.
const chosen = [...all].sort(
	(a, b) => b.popularityScore - a.popularityScore || a.name.localeCompare(b.name)
);

// A published slug never changes (a renamed one needs a 301): the last
// sync's slugs are kept for the same exercises.
const dataDir = join(ROOT, 'src/lib/exercises/data');
const previous = existsSync(join(dataDir, 'exercises.json'))
	? new Map(
			JSON.parse(readFileSync(join(dataDir, 'exercises.json'), 'utf8')).map((e) => [e.id, e.slug])
		)
	: new Map();

// Where the app gives one name to two exercises in a language, the site's
// translation names this one itself (src/lib/exercises/i18n), and the slug
// follows that name.
const i18nDir = join(ROOT, 'src/lib/exercises/i18n');
const renamed = Object.fromEntries(LANGS.map((l) => [l, {}]));
for (const lang of LANGS) {
	const dir = join(i18nDir, lang);
	if (!existsSync(dir)) continue;
	for (const file of readdirSync(dir).filter((f) => f.endsWith('.json'))) {
		for (const [slug, t] of Object.entries(JSON.parse(readFileSync(join(dir, file), 'utf8')))) {
			if (t.name) renamed[lang][slug] = t.name;
		}
	}
}

// ---- Slugs ----------------------------------------------------------------

/** Latin text → slug: accents dropped, lowercase, words joined by hyphens. */
function slugify(text) {
	return text
		.normalize('NFD')
		.replace(/\p{M}/gu, '')
		.replace(/ß/g, 'ss')
		.replace(/[æ]/g, 'ae')
		.replace(/[œ]/g, 'oe')
		.toLowerCase()
		.replace(/['’]/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');
}

// Ukrainian → Latin, the official KMU 2010 table: є ї й ю я are written
// ye yi y yu ya at the start of a word, ie i i iu ia elsewhere; зг is zgh.
const UK = {
	а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ie', ж: 'zh', з: 'z',
	и: 'y', і: 'i', ї: 'i', й: 'i', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p',
	р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh',
	щ: 'shch', ь: '', ю: 'iu', я: 'ia'
};
const UK_START = { є: 'ye', ї: 'yi', й: 'y', ю: 'yu', я: 'ya' };

function transliterate(text) {
	// The apostrophe isn't written, and я after it isn't word-initial: м’яз → miaz.
	const lower = text.toLowerCase().replace(/['’]/g, '').replace(/зг/g, 'zgh');
	let out = '';
	for (let i = 0; i < lower.length; i++) {
		const c = lower[i];
		const start = i === 0 || !/\p{L}/u.test(lower[i - 1]);
		if (start && UK_START[c]) out += UK_START[c];
		else if (c in UK) out += UK[c];
		else out += c;
	}
	return out;
}

// German writes ä ö ü as ae oe ue when they can't be used, as the site's
// other German slugs do (/rechner/aufwaermsaetze-rechner).
const GERMAN = { ä: 'ae', ö: 'oe', ü: 'ue', Ä: 'Ae', Ö: 'Oe', Ü: 'Ue' };

function slugFor(name, lang) {
	if (lang === 'uk') return slugify(transliterate(name));
	if (lang === 'de') return slugify(name.replace(/[äöüÄÖÜ]/g, (c) => GERMAN[c]));
	// French elision splits words: "d’épaule" → "d-epaule", not "depaule".
	if (lang === 'fr') return slugify(name.replace(/['’]/g, '-'));
	return slugify(name);
}

// ---- Terms ----------------------------------------------------------------

/** The app's translation of a term, by language; English if it has none. */
function term(key) {
	const loc = strings[key]?.localizations ?? {};
	const out = { en: key };
	for (const lang of LANGS) {
		// The site writes the typographic apostrophe (docs/translation.md).
		out[lang] = (loc[lang === 'pt' ? 'pt-PT' : lang]?.stringUnit?.value ?? key).replace(/'/g, '’');
	}
	return out;
}

// ---- Exercises ------------------------------------------------------------

const used = Object.fromEntries(['en', ...LANGS].map((l) => [l, new Set()]));
for (const slug of previous.values()) {
	for (const [lang, value] of Object.entries(slug)) used[lang].add(value);
}
const unique = (slug, lang) => {
	let s = slug;
	for (let n = 2; used[lang].has(s); n++) s = `${slug}-${n}`;
	used[lang].add(s);
	return s;
};

const muscles = new Set();
const equipment = new Set();

const exercises = chosen.map((e) => {
	const kept = previous.get(e.id);
	const english = kept?.en ?? slugFor(e.name, 'en');
	const indexed =
		e.popularityScore >= INDEXED || (VOLUME.volumes[english] ?? 0) >= VOLUME.threshold;
	// The site writes the typographic apostrophe in every language but English.
	const local = Object.fromEntries(
		Object.entries(indexed ? e.localizedNames : {}).map(([l, n]) => [l, n.replace(/'/g, '’')])
	);
	const name = { en: e.name, ...local };
	const slug = { en: kept?.en ?? unique(english, 'en') };
	if (indexed) {
		for (const lang of LANGS) {
			const own = renamed[lang][slug.en] ?? name[lang] ?? e.name;
			slug[lang] = kept?.[lang] ?? unique(slugFor(own, lang), lang);
		}
	}

	e.muscleBreakdown.forEach((m) => muscles.add(m.muscle));
	e.equipment.forEach((q) => equipment.add(q));

	return {
		id: e.id,
		slug,
		name,
		aliases: e.aliases ?? [],
		popularity: e.popularityScore,
		indexed,
		difficulty: e.difficulty?.[0] ?? null,
		goals: e.goals ?? [],
		equipment: e.equipment,
		// The app lists some muscles twice (Crunch: Abs, Obliques, Abs); keep
		// each once, where it first appears, at its highest activation.
		muscles: e.muscleBreakdown.reduce((kept, m) => {
			const seen = kept.find((k) => k.muscle === m.muscle);
			if (seen) seen.activation = Math.max(seen.activation, m.activation);
			else kept.push({ ...m });
			return kept;
		}, []),
		reps: e.repRange ?? null,
		rest: e.restBetweenSets ?? null,
		// The app's English; the site's own translations are in ../i18n.
		description: e.description,
		breathing: e.breathing ?? '',
		safety: (e.safety?.keyNotes ?? '')
			.split(';')
			.map((s) => s.trim())
			.filter(Boolean),
		steps: e.howToPerform,
		cues: e.coachingTips?.formCues ?? [],
		mistakes: e.coachingTips?.commonMistakes ?? []
	};
});

const terms = {
	muscles: Object.fromEntries([...muscles].sort().map((k) => [k, term(k)])),
	equipment: Object.fromEntries([...equipment].sort().map((k) => [k, term(k)]))
};

mkdirSync(dataDir, { recursive: true });
writeFileSync(join(dataDir, 'exercises.json'), JSON.stringify(exercises, null, '\t') + '\n');
writeFileSync(join(dataDir, 'terms.json'), JSON.stringify(terms, null, '\t') + '\n');
// Just the slugs, for src/lib/i18n/pages.ts, which every page loads: the
// indexed exercises' slugs in uk, de, es, fr, pt, and the English-only ones.
writeFileSync(
	join(dataDir, 'slugs.json'),
	JSON.stringify({
		languages: LANGS,
		indexed: Object.fromEntries(
			exercises.filter((e) => e.indexed).map((e) => [e.slug.en, LANGS.map((l) => e.slug[l])])
		),
		english: exercises.filter((e) => !e.indexed).map((e) => e.slug.en),
		// A Muscle hub for each muscle that's the main one of an indexed
		// exercise, slugged from the app's name for it.
		muscles: Object.fromEntries(
			[...new Set(exercises.filter((e) => e.indexed).map((e) => e.muscles[0]?.muscle))]
				.filter(Boolean)
				.sort()
				.map((m) => [m, [slugify(m), ...LANGS.map((l) => slugFor(terms.muscles[m][l], l))]])
		)
	}) + '\n'
);

// The muscle × equipment hubs worth a page: searched (data/combo-searches.json)
// and with enough indexed exercises to list.
const COMBOS = JSON.parse(readFileSync(join(dataDir, 'combo-searches.json'), 'utf8'));
const combos = Object.keys(COMBOS.searches).filter((key) => {
	const [muscle, group] = key.split('/');
	const count = exercises.filter(
		(e) => e.indexed && e.muscles[0]?.muscle === muscle && groupsOf(e.equipment).includes(group)
	).length;
	return count >= COMBOS.minimum;
});
writeFileSync(join(dataDir, 'combos.json'), JSON.stringify(combos, null, '\t') + '\n');

// ---- Images ---------------------------------------------------------------

const mediaDir = join(ROOT, 'static/media/exercises');
mkdirSync(mediaDir, { recursive: true });
let encoded = 0;
for (const e of exercises) {
	const src = join(SENTIFF, 'fitness/images', e.id, '1_original.png');
	if (!existsSync(src)) throw new Error(`No image for ${e.slug.en} (${e.id})`);
	for (const size of SIZES) {
		const out = join(mediaDir, `${e.slug.en}-${size}.webp`);
		if (existsSync(out)) continue;
		execFileSync('cwebp', ['-quiet', '-q', '78', '-resize', String(size), '0', src, '-o', out]);
		encoded++;
	}
}

const indexed = exercises.filter((e) => e.indexed).length;
console.log(`${exercises.length} exercises (${indexed} indexed), ${encoded} images encoded`);
