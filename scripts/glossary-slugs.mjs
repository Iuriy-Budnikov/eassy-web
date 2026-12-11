#!/usr/bin/env node
/**
 * Writes src/lib/glossary/slugs.json from the glossary's content, one file
 * per Site language in src/lib/glossary/content: each term's slug in every
 * language (the English one is its id), for src/lib/i18n/pages.ts, which
 * every page loads. Run it after adding or renaming a term.
 *
 *   node scripts/glossary-slugs.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'src/lib/glossary');
const LANGS = ['uk', 'de', 'es', 'fr', 'pt'];

const read = (lang) => JSON.parse(readFileSync(join(DIR, 'content', `${lang}.json`), 'utf8'));
const en = read('en');
const other = Object.fromEntries(LANGS.map((l) => [l, read(l)]));

const slugs = {};
for (const id of Object.keys(en)) {
	slugs[id] = LANGS.map((l) => {
		const slug = other[l][id]?.slug;
		if (!slug || !/^[a-z0-9-]+$/.test(slug)) throw new Error(`Bad ${l} slug for ${id}: ${slug}`);
		return slug;
	});
}
for (const [i, l] of LANGS.entries()) {
	const all = Object.values(slugs).map((s) => s[i]);
	if (new Set(all).size !== all.length) throw new Error(`Duplicate ${l} glossary slug`);
}

writeFileSync(join(DIR, 'slugs.json'), JSON.stringify({ languages: LANGS, terms: slugs }) + '\n');
console.log(`${Object.keys(slugs).length} terms`);
