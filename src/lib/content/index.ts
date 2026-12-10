import type { Component } from 'svelte';

import type { Lang } from '$lib/i18n/languages';

/**
 * Long-form pages (support, privacy, terms) are written whole in each Site
 * language rather than cut into messages: one component per page and
 * language, `src/lib/content/<page>/<lang>.svelte`, exporting its head tags
 * as `meta`. Translated legal pages say that the English version is binding.
 */
export type ContentPage = 'support' | 'privacy' | 'terms';

export type ContentMeta = { title: string; description: string; ogDescription: string };

type ContentModule = { default: Component; meta: ContentMeta };

// One chunk per page and language, so a page only downloads its own.
const modules = import.meta.glob<ContentModule>('./*/*.svelte');

export async function loadContent(page: ContentPage, lang: Lang) {
	const load = modules[`./${page}/${lang}.svelte`];
	if (!load) throw new Error(`No ${lang} version of ${page}`);
	const mod = await load();
	return { Content: mod.default, meta: mod.meta };
}
