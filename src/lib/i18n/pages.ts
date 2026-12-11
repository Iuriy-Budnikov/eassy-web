import { ALTERNATIVES, COMPARED, ROUNDUP_IDS, type RoundupId } from '../compare/ids';
import EXERCISE_SLUGS from '../exercises/data/slugs.json';
import ALTERNATIVE_PAGES from '../exercises/data/alternatives.json';
import COMBOS from '../exercises/data/combos.json';
import { LIBRARY_PAGES, libraryPath } from '../exercises';
import { EQUIPMENT_PREFIX, GROUPS, GROUP_SLUGS } from '../exercises/equipment';
import { GLOSSARY } from '../glossary';
import GLOSSARY_SLUGS from '../glossary/slugs.json';
import { GUIDES } from '../guides';
import GUIDE_SLUGS from '../guides/slugs.json';
import MUSCLE_GUIDE_SLUGS from '../guides/muscles/slugs.json';
import { PROGRAMS } from '../programs';
import PROGRAM_SLUGS from '../programs/slugs.json';
import { LANGS, PREFIXED, type Lang } from './languages';

/**
 * Every page's path in each Site language, keyed by its English path. Slugs
 * are translated, Ukrainian ones transliterated (KMU 2010); see
 * docs/adr/0003-language-url-scheme.md. A page renamed here needs a 301 from
 * its old path. Add every new page here: this map drives prerendering,
 * `hreflang`, the Language switcher and `sitemap.xml`.
 *
 * Internally every Language version renders the English route under its
 * prefix (`/de/rechner/hantelscheiben-rechner` → `/de/tools/plate-calculator`):
 * `reroute` in src/hooks.ts does the mapping.
 */
const SLUGS: Record<string, Partial<Record<Exclude<Lang, 'en'>, string>>> = {
	'/': { uk: '', de: '', es: '', fr: '', pt: '' },
	'/apple-watch': {
		uk: '/dodatok-dlia-trenuvan-apple-watch',
		de: '/krafttraining-app-apple-watch',
		es: '/app-gimnasio-apple-watch',
		fr: '/application-musculation-apple-watch',
		pt: '/app-ginasio-apple-watch'
	},
	'/free-workout-tracker': {
		uk: '/bezkoshtovnyi-shchodennyk-trenuvan',
		de: '/kostenloser-trainingstracker',
		es: '/registro-de-entrenamiento-gratis',
		fr: '/carnet-entrainement-gratuit',
		pt: '/registo-de-treino-gratis'
	},
	'/features/training-readiness': {
		uk: '/mozhlyvosti/hotovnist-do-trenuvan',
		de: '/funktionen/trainingsbereitschaft',
		es: '/funciones/preparacion-para-entrenar',
		fr: '/fonctionnalites/forme-entrainement',
		pt: '/funcionalidades/prontidao-de-treino'
	},
	'/features/smart-progression': {
		uk: '/mozhlyvosti/rozumna-prohresiia',
		de: '/funktionen/smart-progression',
		es: '/funciones/smart-progression',
		fr: '/fonctionnalites/progression-intelligente',
		pt: '/funcionalidades/progressao-inteligente'
	},
	'/features/training-balance': {
		uk: '/mozhlyvosti/balans-navantazhennia',
		de: '/funktionen/trainingsbalance',
		es: '/funciones/equilibrio-de-entrenamiento',
		fr: '/fonctionnalites/equilibre-entrainement',
		pt: '/funcionalidades/equilibrio-de-treino'
	},
	'/tools': {
		uk: '/kalkuliatory',
		de: '/rechner',
		es: '/calculadoras',
		fr: '/calculateurs',
		pt: '/calculadoras'
	},
	'/tools/one-rep-max-calculator': {
		uk: '/kalkuliatory/kalkuliator-1pm',
		de: '/rechner/1rm-rechner',
		es: '/calculadoras/calculadora-rm',
		fr: '/calculateurs/calcul-1rm',
		pt: '/calculadoras/calculadora-rm'
	},
	'/tools/one-rep-max-calculator/bench': {
		uk: '/kalkuliatory/kalkuliator-1pm/zhym-lezhachy',
		de: '/rechner/1rm-rechner/bankdruecken',
		es: '/calculadoras/calculadora-rm/press-banca',
		fr: '/calculateurs/calcul-1rm/developpe-couche',
		pt: '/calculadoras/calculadora-rm/supino'
	},
	'/tools/one-rep-max-calculator/squat': {
		uk: '/kalkuliatory/kalkuliator-1pm/prysidannia',
		de: '/rechner/1rm-rechner/kniebeuge',
		es: '/calculadoras/calculadora-rm/sentadilla',
		fr: '/calculateurs/calcul-1rm/squat',
		pt: '/calculadoras/calculadora-rm/agachamento'
	},
	'/tools/one-rep-max-calculator/deadlift': {
		uk: '/kalkuliatory/kalkuliator-1pm/stanova-tiaha',
		de: '/rechner/1rm-rechner/kreuzheben',
		es: '/calculadoras/calculadora-rm/peso-muerto',
		fr: '/calculateurs/calcul-1rm/souleve-de-terre',
		pt: '/calculadoras/calculadora-rm/peso-morto'
	},
	'/tools/plate-calculator': {
		uk: '/kalkuliatory/kalkuliator-mlyntsiv',
		de: '/rechner/hantelscheiben-rechner',
		es: '/calculadoras/calculadora-de-discos',
		fr: '/calculateurs/calculateur-de-disques',
		pt: '/calculadoras/calculadora-de-discos'
	},
	'/tools/warm-up-calculator': {
		uk: '/kalkuliatory/kalkuliator-rozmynky',
		de: '/rechner/aufwaermsaetze-rechner',
		es: '/calculadoras/calculadora-de-calentamiento',
		fr: '/calculateurs/calculateur-echauffement',
		pt: '/calculadoras/calculadora-de-aquecimento'
	},
	'/tools/rpe-chart': {
		uk: '/kalkuliatory/tablytsia-rpe',
		de: '/rechner/rpe-tabelle',
		es: '/calculadoras/tabla-rpe',
		fr: '/calculateurs/tableau-rpe',
		pt: '/calculadoras/tabela-rpe'
	},
	'/tools/wilks-calculator': {
		uk: '/kalkuliatory/kalkuliator-wilksa',
		de: '/rechner/wilks-rechner',
		es: '/calculadoras/calculadora-wilks',
		fr: '/calculateurs/calcul-wilks',
		pt: '/calculadoras/calculadora-wilks'
	},
	'/tools/dots-calculator': {
		uk: '/kalkuliatory/kalkuliator-dots',
		de: '/rechner/dots-rechner',
		es: '/calculadoras/calculadora-dots',
		fr: '/calculateurs/calcul-dots',
		pt: '/calculadoras/calculadora-dots'
	},
	'/tools/ipf-gl-calculator': {
		uk: '/kalkuliatory/kalkuliator-ipf-gl',
		de: '/rechner/ipf-gl-rechner',
		es: '/calculadoras/calculadora-ipf-gl',
		fr: '/calculateurs/calcul-ipf-gl',
		pt: '/calculadoras/calculadora-ipf-gl'
	},
	'/support': {
		uk: '/pidtrymka',
		de: '/support',
		es: '/soporte',
		fr: '/assistance',
		pt: '/suporte'
	},
	'/privacy-policy': {
		uk: '/konfidentsiinist',
		de: '/datenschutz',
		es: '/privacidad',
		fr: '/confidentialite',
		pt: '/privacidade'
	},
	'/terms-and-conditions': {
		uk: '/umovy',
		de: '/nutzungsbedingungen',
		es: '/terminos',
		fr: '/conditions',
		pt: '/termos'
	}
};

// The /compare/ hub and one Comparison page per competitor compared so far.
// The competitor's name is the slug in every language.
const COMPARE: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/porivniannia',
	de: '/vergleich',
	es: '/comparativa',
	fr: '/comparatif',
	pt: '/comparacao'
};
SLUGS['/compare'] = COMPARE;
for (const id of COMPARED) {
	SLUGS[`/compare/${id}`] = Object.fromEntries(
		Object.entries(COMPARE).map(([lang, prefix]) => [lang, `${prefix}/${id}`])
	) as Record<Exclude<Lang, 'en'>, string>;
}

// One Alternatives page per competitor that has one, named the same way.
const ALTERNATIVES_PREFIX: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/alternatyvy',
	de: '/alternativen',
	es: '/alternativas',
	fr: '/alternatives',
	pt: '/alternativas'
};
for (const id of Object.keys(ALTERNATIVES)) {
	SLUGS[`/alternatives/${id}`] = Object.fromEntries(
		Object.entries(ALTERNATIVES_PREFIX).map(([lang, prefix]) => [lang, `${prefix}/${id}`])
	) as Record<Exclude<Lang, 'en'>, string>;
}

// The Roundups, under /best/ with slugs written for each language's search.
const ROUNDUPS: Record<RoundupId, Record<Exclude<Lang, 'en'>, string>> = {
	'apple-watch-weightlifting-app': {
		uk: '/naikrashchi/dodatky-dlia-trenuvan-apple-watch',
		de: '/beste/krafttraining-apps-apple-watch',
		es: '/mejores/apps-gimnasio-apple-watch',
		fr: '/meilleures/applications-musculation-apple-watch',
		pt: '/melhores/apps-ginasio-apple-watch'
	},
	'free-workout-tracker': {
		uk: '/naikrashchi/bezkoshtovni-shchodennyky-trenuvan',
		de: '/beste/kostenlose-trainingstracker',
		es: '/mejores/apps-registro-entrenamiento-gratis',
		fr: '/meilleures/carnets-entrainement-gratuits',
		pt: '/melhores/apps-registo-treino-gratis'
	},
	'gym-app-iphone': {
		uk: '/naikrashchi/dodatky-dlia-zaly-iphone',
		de: '/beste/gym-apps-iphone',
		es: '/mejores/apps-gimnasio-iphone',
		fr: '/meilleures/applications-salle-de-sport-iphone',
		pt: '/melhores/apps-ginasio-iphone'
	}
};
for (const id of ROUNDUP_IDS) SLUGS[`/best/${id}`] = ROUNDUPS[id];

// The Exercise library: the /exercises/ hub and an Exercise page per
// exercise, slugged from the app's own name for it in each language
// (scripts/sync-exercises.mjs).
const EXERCISES: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/vpravy',
	de: '/uebungen',
	es: '/ejercicios',
	fr: '/exercices',
	pt: '/exercicios'
};
// Exercises that aren't translated are in English only.
SLUGS['/exercises'] = EXERCISES;
for (const [en, slugs] of Object.entries(EXERCISE_SLUGS.indexed)) {
	SLUGS[`/exercises/${en}`] = Object.fromEntries(
		EXERCISE_SLUGS.languages.map((lang, i) => [
			lang,
			`${EXERCISES[lang as Exclude<Lang, 'en'>]}/${slugs[i]}`
		])
	);
}
for (const en of EXERCISE_SLUGS.english) {
	SLUGS[`/exercises/${en}`] = {};
}

// The Exercise library's later pages, which scrolling the first one walks
// through (ExerciseGrid.svelte).
const PAGE: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/storinka',
	de: '/seite',
	es: '/pagina',
	fr: '/page',
	pt: '/pagina'
};
for (let n = 2; n <= LIBRARY_PAGES; n++) {
	SLUGS[libraryPath(n)] = Object.fromEntries(
		(Object.keys(PAGE) as Exclude<Lang, 'en'>[]).map((lang) => [lang, `${EXERCISES[lang]}${PAGE[lang]}/${n}`])
	);
}

// An alternatives page under each Exercise page that people search swaps for.
const ALTERNATIVES_SUFFIX: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/alternatyvy',
	de: '/alternativen',
	es: '/alternativas',
	fr: '/alternatives',
	pt: '/alternativas'
};
for (const en of Object.keys(ALTERNATIVE_PAGES.pages)) {
	const exercise = SLUGS[`/exercises/${en}`];
	if (!exercise?.uk) throw new Error(`Alternatives for ${en}, which isn't indexed`);
	SLUGS[`/exercises/${en}/alternatives`] = Object.fromEntries(
		(Object.keys(ALTERNATIVES_SUFFIX) as Exclude<Lang, 'en'>[]).map((lang) => [
			lang,
			`${exercise[lang]}${ALTERNATIVES_SUFFIX[lang]}`
		])
	);
}

// A Muscle hub per muscle, under the same prefix, slugged from the app's name
// for the muscle in each language.
const MUSCLE: Record<Exclude<Lang, 'en'>, string> = {
	uk: '/miaz',
	de: '/muskel',
	es: '/musculo',
	fr: '/muscle',
	pt: '/musculo'
};
for (const [en, ...slugs] of Object.values(EXERCISE_SLUGS.muscles)) {
	SLUGS[`/exercises/muscle/${en}`] = Object.fromEntries(
		EXERCISE_SLUGS.languages.map((lang, i) => [
			lang,
			`${EXERCISES[lang as Exclude<Lang, 'en'>]}${MUSCLE[lang as Exclude<Lang, 'en'>]}/${slugs[i]}`
		])
	);
}

// A muscle × equipment hub under its Muscle hub, for the combinations
// people search (data/combos.json).
for (const combo of COMBOS) {
	const [muscle, group] = combo.split('/') as [keyof typeof EXERCISE_SLUGS.muscles, (typeof GROUPS)[number]];
	const [en] = EXERCISE_SLUGS.muscles[muscle];
	const hub = SLUGS[`/exercises/muscle/${en}`];
	SLUGS[`/exercises/muscle/${en}/${group}`] = Object.fromEntries(
		(Object.keys(GROUP_SLUGS[group]) as Exclude<Lang, 'en'>[]).map((lang) => [
			lang,
			`${hub[lang]}/${GROUP_SLUGS[group][lang]}`
		])
	);
}

// An Equipment hub per group of equipment.
for (const group of GROUPS) {
	SLUGS[`/exercises/equipment/${group}`] = Object.fromEntries(
		Object.entries(GROUP_SLUGS[group]).map(([lang, slug]) => [
			lang,
			`${EXERCISES[lang as Exclude<Lang, 'en'>]}${EQUIPMENT_PREFIX[lang as Exclude<Lang, 'en'>]}/${slug}`
		])
	);
}

// The glossary: the hub and a Term page per term, slugged from its name in
// each language (scripts/content-slugs.mjs).
SLUGS['/glossary'] = GLOSSARY;
for (const [id, slugs] of Object.entries(GLOSSARY_SLUGS.pages)) {
	SLUGS[`/glossary/${id}`] = Object.fromEntries(
		GLOSSARY_SLUGS.languages.map((lang, i) => [
			lang,
			`${GLOSSARY[lang as Exclude<Lang, 'en'>]}/${slugs[i]}`
		])
	);
}

// The Guides, the same way.
SLUGS['/guides'] = GUIDES;
for (const [id, slugs] of Object.entries(GUIDE_SLUGS.pages)) {
	SLUGS[`/guides/${id}`] = Object.fromEntries(
		GUIDE_SLUGS.languages.map((lang, i) => [lang, `${GUIDES[lang as Exclude<Lang, 'en'>]}/${slugs[i]}`])
	);
}

for (const [en, ...slugs] of Object.values(MUSCLE_GUIDE_SLUGS.pages)) {
	SLUGS[`/guides/${en}`] = Object.fromEntries(
		MUSCLE_GUIDE_SLUGS.languages.map((lang, i) => [lang, `${GUIDES[lang as Exclude<Lang, 'en'>]}/${slugs[i]}`])
	);
}

// The Program pages.
SLUGS['/programs'] = PROGRAMS;
for (const [id, slugs] of Object.entries(PROGRAM_SLUGS.pages)) {
	SLUGS[`/programs/${id}`] = Object.fromEntries(
		PROGRAM_SLUGS.languages.map((lang, i) => [lang, `${PROGRAMS[lang as Exclude<Lang, 'en'>]}/${slugs[i]}`])
	);
}

/** Every page, by its English path. */
export const PAGE_KEYS = Object.keys(SLUGS);

/** A page's path in one language: `localise('/tools', 'de')` → `/de/rechner`. */
export function localise(key: string, lang: Lang): string {
	if (lang === 'en') return key;
	const slug = SLUGS[key]?.[lang];
	if (slug === undefined) throw new Error(`No ${lang} path for ${key}`);
	return `/${lang}${slug}`;
}

/** Whether a page has a Language version in a language. */
export const has = (key: string, lang: Lang) => lang === 'en' || SLUGS[key]?.[lang] !== undefined;

/** Each language's path for one page, for the languages it's in. */
export const alternates = (key: string) =>
	LANGS.filter((lang) => has(key, lang)).map((lang) => ({ lang, path: localise(key, lang) }));

// Translated path → the page's English path and language.
const BY_PATH = new Map<string, { key: string; lang: Lang }>();
for (const key of PAGE_KEYS) {
	BY_PATH.set(key, { key, lang: 'en' });
	for (const lang of PREFIXED) if (has(key, lang)) BY_PATH.set(localise(key, lang), { key, lang });
}

/** Which page and language a path is, or undefined if it is none of them. */
export function lookup(pathname: string): { key: string; lang: Lang } | undefined {
	const path = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
	return BY_PATH.get(path);
}

/** Every page in every language: what gets prerendered and listed in the sitemap. */
export const ALL_PATHS = PAGE_KEYS.flatMap((key) => alternates(key).map((a) => a.path));
