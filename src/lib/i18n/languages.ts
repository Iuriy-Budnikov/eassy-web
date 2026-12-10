/**
 * The Site languages (GLOSSARY.md): the app's six. English is the source and
 * lives at the root; the others sit under their prefix
 * (docs/adr/0003-language-url-scheme.md).
 */
export const LANGS = ['en', 'uk', 'de', 'es', 'fr', 'pt'] as const;

export type Lang = (typeof LANGS)[number];

/** The languages with a URL prefix: every one but English. */
export const PREFIXED = LANGS.filter((l) => l !== 'en') as Exclude<Lang, 'en'>[];

export type Language = {
	/** `<html lang>` and `hreflang`. */
	tag: string;
	/** As the language names itself, for the Language switcher. */
	name: string;
	/** For numbers: 2.5 vs 2,5, 1,000 vs 1 000. */
	numbers: string;
	/** Open Graph `og:locale`. */
	ogLocale: string;
};

export const LANGUAGES: Record<Lang, Language> = {
	en: { tag: 'en', name: 'English', numbers: 'en-US', ogLocale: 'en_US' },
	uk: { tag: 'uk', name: 'Українська', numbers: 'uk-UA', ogLocale: 'uk_UA' },
	de: { tag: 'de', name: 'Deutsch', numbers: 'de-DE', ogLocale: 'de_DE' },
	es: { tag: 'es', name: 'Español', numbers: 'es-ES', ogLocale: 'es_ES' },
	fr: { tag: 'fr', name: 'Français', numbers: 'fr-FR', ogLocale: 'fr_FR' },
	pt: { tag: 'pt-PT', name: 'Português', numbers: 'pt-PT', ogLocale: 'pt_PT' }
};

export const isLang = (value: string | undefined): value is Lang =>
	(LANGS as readonly string[]).includes(value ?? '');

/**
 * The Site language a browser asks for, from `Accept-Language`, or null if it
 * names none of them. Any Portuguese counts as `pt` until there is a Brazilian
 * version.
 */
export function pickLanguage(acceptLanguage: string | null): Lang | null {
	if (!acceptLanguage) return null;
	const ranked = acceptLanguage
		.split(',')
		.map((part) => {
			const [range, ...params] = part.trim().toLowerCase().split(';');
			const q = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
			return { base: range.split('-')[0], q: q ? Number(q.slice(2)) : 1 };
		})
		.filter((r) => r.base && r.q > 0)
		.sort((a, b) => b.q - a.q);
	for (const { base } of ranked) if (isLang(base)) return base;
	return null;
}
