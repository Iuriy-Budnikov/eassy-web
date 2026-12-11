#!/usr/bin/env node
/**
 * Writes slugs.json for the glossary, the Guides and the muscle Guides from their content, one
 * file per Site language in src/lib/<kind>/content: each page's slug in every
 * language (the English one is its id), for src/lib/i18n/pages.ts, which
 * every page loads. Run it after adding or renaming a term or a Guide.
 *
 *   node scripts/content-slugs.mjs
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const LANGS = ['uk', 'de', 'es', 'fr', 'pt'];

for (const kind of ['glossary', 'guides', 'programs']) {
	const dir = join(ROOT, 'src/lib', kind);
	const read = (lang) => JSON.parse(readFileSync(join(dir, 'content', `${lang}.json`), 'utf8'));
	if (!existsSync(join(dir, 'content', 'en.json'))) continue;
	const en = read('en');
	const other = Object.fromEntries(LANGS.map((l) => [l, read(l)]));

	const slugs = {};
	for (const id of Object.keys(en)) {
		slugs[id] = LANGS.map((l) => {
			const slug = other[l][id]?.slug;
			if (!slug || !/^[a-z0-9-]+$/.test(slug)) throw new Error(`Bad ${l} ${kind} slug for ${id}: ${slug}`);
			return slug;
		});
	}
	for (const [i, l] of LANGS.entries()) {
		const all = Object.values(slugs).map((s) => s[i]);
		if (new Set(all).size !== all.length) throw new Error(`Duplicate ${l} ${kind} slug`);
	}

	writeFileSync(join(dir, 'slugs.json'), JSON.stringify({ languages: LANGS, pages: slugs }) + '\n');
	console.log(`${kind}: ${Object.keys(slugs).length}`);
}

// The "best <muscle> exercises" Guides, keyed by the app's muscle name: the
// English slug comes from the English title ("The best glute exercises" →
// best-glute-exercises), the others from each translation.
{
	const dir = join(ROOT, 'src/lib/guides/muscles');
	const read = (lang) => JSON.parse(readFileSync(join(dir, `${lang}.json`), 'utf8'));
	if (existsSync(join(dir, 'en.json'))) {
		const en = read('en');
		const other = Object.fromEntries(LANGS.map((l) => [l, read(l)]));
		const pages = {};
		for (const [muscle, page] of Object.entries(en)) {
			const english = page.title
				.replace(/^The /, '')
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, '-')
				.replace(/^-|-$/g, '');
			pages[muscle] = [
				english,
				...LANGS.map((l) => {
					const slug = other[l][muscle]?.slug;
					if (!slug || !/^[a-z0-9-]+$/.test(slug)) throw new Error(`Bad ${l} slug for ${muscle}: ${slug}`);
					return slug;
				})
			];
		}
		writeFileSync(join(dir, 'slugs.json'), JSON.stringify({ languages: LANGS, pages }) + '\n');
		console.log(`muscle guides: ${Object.keys(pages).length}`);
	}
}
