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
 * - src/lib/exercises/data/slugs.json — each exercise's slug per language;
 * - src/lib/exercises/data/terms.json — the app's names for muscles and
 *   equipment in each language;
 * - static/media/exercises/<slug>-{480,960}.webp — each image re-encoded,
 *   skipped when it already exists (needs `cwebp`).
 *
 * The fields the app has only in English are translated in this repo, in
 * src/lib/exercises/i18n/<lang>.json; this script never touches those.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SENTIFF = resolve(process.argv[2] ?? join(ROOT, '..', 'sentiff'));
const LANGS = ['uk', 'de', 'es', 'fr', 'pt'];
const SIZES = [480, 960];

/**
 * The exercises the site shows. The first Exercise pages (#16) are a few of
 * the app's most popular lifts; #17 opens this to every exercise.
 */
const SEED = [
	'Barbell Deadlift',
	'Barbell Back Squat',
	'Barbell Bench Press',
	'Barbell Overhead Press',
	'Barbell Romanian Deadlift',
	'Pull-Up',
	'Push-Up',
	'Dumbbell Bicep Curl'
];

const all = JSON.parse(readFileSync(join(SENTIFF, 'scripts/exercises.json'), 'utf8'));
const strings = JSON.parse(readFileSync(join(SENTIFF, 'eassy/Localizable.xcstrings'), 'utf8')).strings;

const chosen = SEED.map((name) => {
	const found = all.find((e) => e.name === name);
	if (!found) throw new Error(`No exercise named ${name}`);
	return found;
});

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
	const lower = text.toLowerCase().replace(/зг/g, 'zgh');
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
const unique = (slug, lang) => {
	let s = slug;
	for (let n = 2; used[lang].has(s); n++) s = `${slug}-${n}`;
	used[lang].add(s);
	return s;
};

const muscles = new Set();
const equipment = new Set();

const exercises = chosen.map((e) => {
	const name = { en: e.name, ...e.localizedNames };
	const slug = { en: unique(slugFor(e.name, 'en'), 'en') };
	for (const lang of LANGS) slug[lang] = unique(slugFor(name[lang] ?? e.name, lang), lang);

	e.muscleBreakdown.forEach((m) => muscles.add(m.muscle));
	e.equipment.forEach((q) => equipment.add(q));

	return {
		id: e.id,
		slug,
		name,
		aliases: e.aliases ?? [],
		popularity: e.popularityScore,
		difficulty: e.difficulty?.[0] ?? null,
		equipment: e.equipment,
		muscles: e.muscleBreakdown,
		reps: e.repRange ?? null,
		rest: e.restBetweenSets ?? null,
		// In English only in the app; translated in ../i18n.
		description: e.description,
		breathing: e.breathing ?? '',
		safety: (e.safety?.keyNotes ?? '')
			.split(';')
			.map((s) => s.trim())
			.filter(Boolean),
		// In the app's languages; a language it lacks is translated in ../i18n.
		steps: { en: e.howToPerform, ...e.localizedHowToPerform },
		tips: { en: e.coachingTips, ...e.localizedCoachingTips }
	};
});

const terms = {
	muscles: Object.fromEntries([...muscles].sort().map((k) => [k, term(k)])),
	equipment: Object.fromEntries([...equipment].sort().map((k) => [k, term(k)]))
};

const dataDir = join(ROOT, 'src/lib/exercises/data');
mkdirSync(dataDir, { recursive: true });
writeFileSync(join(dataDir, 'exercises.json'), JSON.stringify(exercises, null, '\t') + '\n');
writeFileSync(join(dataDir, 'terms.json'), JSON.stringify(terms, null, '\t') + '\n');
// Just the slugs, for src/lib/i18n/pages.ts, which every page loads.
writeFileSync(
	join(dataDir, 'slugs.json'),
	JSON.stringify(Object.fromEntries(exercises.map((e) => [e.slug.en, e.slug])), null, '\t') + '\n'
);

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

console.log(`${exercises.length} exercises, ${encoded} images encoded`);
